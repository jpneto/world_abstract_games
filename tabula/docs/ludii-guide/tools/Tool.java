// Runs Ludii for the guide. Reads a list of jobs (JSON) from a file and writes the answers (JSON) to another.
//   check {lud, games, max}         compile, and play random games
//   eval  {lud, play, exprs}        values of expressions in a position; "=moves" lists the legal moves
//   dump  {lud, play}               the board and what is on it, for the figures
//   trace {lud, games, max, seed}   random games with all positions that every move leads to, to compare with Tabula
import java.io.*; import java.nio.file.*; import java.util.*;
import org.json.*;
import compiler.Compiler; import game.Game; import game.types.board.SiteType; import game.functions.booleans.BooleanFunction;
import game.functions.ints.IntFunction; import game.functions.intArray.IntArrayFunction; import game.functions.region.RegionFunction; import game.functions.floats.FloatFunction;
import main.grammar.*; import other.context.*; import other.trial.Trial; import other.move.Move; import other.topology.*; import other.state.container.ContainerState;
import gnu.trove.list.array.TIntArrayList;

public class Tool {
  static PrintStream out = System.out, err = System.err; static ByteArrayOutputStream noise = new ByteArrayOutputStream();
  public static void main(String[] a) throws Exception {
    JSONArray jobs = new JSONArray(new String(Files.readAllBytes(Paths.get(a[0])), "UTF-8")); JSONArray res = new JSONArray();
    PrintStream quiet = new PrintStream(noise, true, "UTF-8"); System.setOut(quiet); System.setErr(quiet);
    for (int i = 0; i < jobs.length(); i++) {
      JSONObject j = jobs.getJSONObject(i), r = new JSONObject(); noise.reset();
      try { run(j, r); } catch (Throwable t) { StringWriter w = new StringWriter(); t.printStackTrace(new PrintWriter(w)); r.put("error", String.valueOf(t.getMessage())); r.put("trace", w.toString().substring(0, Math.min(1500, w.toString().length()))); }
      if (r.has("error")) r.put("noise", noise.toString("UTF-8").substring(0, Math.min(1500, noise.toString("UTF-8").length())));
      res.put(r);
    }
    Files.write(Paths.get(a[1]), res.toString().getBytes("UTF-8")); System.exit(0);
  }
  static Game compile(JSONObject j) {
    Description d = new Description(j.getString("lud")); Report rep = new Report();
    main.options.UserSelections us = new main.options.UserSelections(new ArrayList<String>());
    if (j.has("options")) { List<String> l = new ArrayList<>(); for (Object o : j.getJSONArray("options")) l.add((String) o); us = new main.options.UserSelections(l); }
    Game g = (Game) Compiler.compile(d, us, rep, false);
    if (g == null) throw new RuntimeException("no game");
    if (rep.isError()) throw new RuntimeException(rep.errors().toString());
    if (g.hasMissingRequirement() || g.willCrash()) throw new RuntimeException("missing requirement or will crash: " + g.requirementReport());
    return g;
  }
  static Topology topo(Context c) { return c.board().topology(); }
  static String label(Context c, SiteType t, int s) {
    if (s < 0) return s == -1 ? "off" : String.valueOf(s);
    int cont = s < c.containerId().length ? c.containerId()[s] : 0; if (cont > 0) return "hand" + cont + (c.game().equipment().containers()[cont].numSites() > 1 ? "." + (s - c.sitesFrom()[cont]) : "");
    List<? extends TopologyElement> l = topo(c).getGraphElements(t); return s < l.size() ? l.get(s).label() : "#" + s;
  }
  static String name(Context c, Move m) {
    if (m.isPass()) return "Pass"; if (m.isSwap()) return "Swap";
    String f = label(c, m.fromType(), m.from()), t = label(c, m.toType(), m.to());
    String extra = ""; for (other.action.Action x : m.actions()) if (x.isDecision() && x instanceof other.action.move.ActionPromote) extra = "=" + c.components()[x.what()].name();
    return (m.from() == m.to() ? t : f + "-" + t) + extra;
  }
  static List<Move> legal(Context c) { List<Move> l = new ArrayList<>(); if (!c.trial().over()) for (Move m : c.game().moves(c).moves()) l.add(m); return l; }
  static Context open(Game g, JSONObject j) {
    Trial t = new Trial(g); Context c = new Context(g, t); g.start(c);
    if (j.has("play")) for (Object o : j.getJSONArray("play")) {
      String s = (String) o; int k = 1; if (s.contains("#")) { k = Integer.parseInt(s.substring(s.indexOf('#') + 1)); s = s.substring(0, s.indexOf('#')); }
      Move hit = null; List<String> all = new ArrayList<>(); for (Move m : legal(c)) { String n = name(c, m); all.add(n); if (n.equals(s) && --k == 0) hit = m; }
      if (hit == null) throw new RuntimeException("no move " + o + " in " + all); g.apply(c, hit);
    }
    return c;
  }
  static String status(Context c) { return !c.trial().over() ? (c.game().players().count() > 2 && !c.winners().isEmpty() ? "P" + c.winners().get(0) : "-") : c.winners().size() == 1 ? "P" + c.winners().get(0) : c.trial().status() == null ? "?" : c.trial().status().winner() == 0 ? (c.winners().size() > 1 ? "shared" + c.winners() : "draw") : "P" + c.trial().status().winner(); }
  static void run(JSONObject j, JSONObject r) throws Exception {
    Game g = compile(j); String op = j.getString("op"); int max = j.optInt("max", 400);
    if (op.equals("check")) {
      Random rnd = new Random(j.optInt("seed", 1)); Map<String, Integer> ends = new TreeMap<>(); long plies = 0; int first = 0; long branch = 0;
      Context x = open(g, j); first = legal(x).size(); List<String> names = new ArrayList<>(); for (Move m : legal(x)) if (names.size() < 12) names.add(name(x, m));
      for (int n = 0; n < j.optInt("games", 20); n++) { Context c = open(g, j); int p = 0; while (!c.trial().over() && p < max) { List<Move> l = legal(c); if (l.isEmpty()) break; branch += l.size(); g.apply(c, l.get(rnd.nextInt(l.size()))); p++; } plies += p; ends.merge(status(c), 1, Integer::sum); }
      r.put("first", first); r.put("names", names); r.put("ends", new JSONObject(ends)); r.put("plies", plies / (double) Math.max(1, j.optInt("games", 20))); r.put("branch", plies == 0 ? 0 : branch / (double) plies); r.put("name", g.name());
      if (j.has("heuristic")) r.put("x", 0);
    } else if (op.equals("eval")) {
      Context c = open(g, j); JSONArray v = new JSONArray(); for (Object o : j.getJSONArray("exprs")) v.put(eval(g, c, (String) o, j)); r.put("values", v); r.put("mover", c.state().mover()); r.put("status", status(c));
    } else if (op.equals("perft")) { Context c = open(g, j); JSONArray n = new JSONArray(); for (int d = 1; d <= j.getInt("depth"); d++) n.put(perft(g, c, d)); r.put("counts", n);
    } else if (op.equals("dump")) { Context c = open(g, j); r.put("board", dump(c)); r.put("position", position(c)); r.put("status", status(c));
    } else if (op.equals("trace")) {
      Random rnd = new Random(j.optInt("seed", 1)); JSONArray games = new JSONArray(); Context x = open(g, j); r.put("board", dump(x)); boolean turns = j.optBoolean("turns", false);
      for (int n = 0; n < j.optInt("games", 5); n++) {
        Context c = open(g, j); JSONArray ps = new JSONArray(); int p = 0;
        while (p < max) {
          JSONObject o = new JSONObject(); o.put("at", position(c)); o.put("me", c.state().mover()); o.put("result", status(c)); List<Move> l = legal(c);
          TreeSet<String> next = new TreeSet<>(); JSONArray nx = new JSONArray();
          int step = j.optInt("every", 1);
          if (turns) { List<Object[]> done = new ArrayList<>(); if (!l.isEmpty()) turns(g, c, "", c.state().mover(), done, 0);
            for (Object[] q : done) { Context d = (Context) q[1]; JSONObject z = new JSONObject(); z.put("at", position(d)); z.put("me", d.state().mover()); z.put("result", status(d)); z.put("name", q[0]); if (next.add(z.get("at") + "|" + z.get("me") + z.get("result"))) nx.put(z); }
            o.put("next", nx); o.put("full", true); ps.put(o); if (done.isEmpty() || c.trial().over()) break;
            Object[] q = done.get(rnd.nextInt(done.size())); o.put("played", q[0]); c = (Context) q[1]; p++; continue; }
          if (p % step == 0) for (Move m : l) { Context d = new Context(c); g.apply(d, m); JSONObject q = new JSONObject(); q.put("at", position(d)); q.put("me", d.state().mover()); q.put("result", status(d)); q.put("name", name(c, m)); if (next.add(q.get("at") + "|" + q.get("me") + q.get("result"))) nx.put(q); }
          o.put("next", nx); o.put("full", p % step == 0); ps.put(o); if (l.isEmpty() || !status(c).equals("-")) break;
          Move m = l.get(rnd.nextInt(l.size())); while (j.optBoolean("nopass") && (m.isPass() || m.isSwap()) && l.stream().anyMatch(q -> !q.isPass() && !q.isSwap())) m = l.get(rnd.nextInt(l.size())); o.put("played", name(c, m)); g.apply(c, m); p++;
        }
        games.put(ps);
      }
      r.put("games", games);
    }
  }
  static long perft(Game g, Context c, int depth) {         // positions after so many turns; a turn may take several moves
    if (depth == 0) return 1; List<Object[]> l = new ArrayList<>(); if (!c.trial().over()) turns(g, c, "", c.state().mover(), l, 0); if (depth == 1) return l.size();
    long n = 0; for (Object[] o : l) n += perft(g, (Context) o[1], depth - 1); return n; }
  // all positions at the end of a turn that may consist of several moves
  static void turns(Game g, Context c, String so, int me, List<Object[]> out, int depth) {
    for (Move m : legal(c)) { Context d = new Context(c); g.apply(d, m); String n = so + (so.isEmpty() ? "" : " ") + name(c, m);
      if (d.trial().over() || d.state().mover() != me || depth > 30) out.add(new Object[] { n, d }); else turns(g, d, n, me, out, depth + 1); }
  }
  static JSONArray xy(TopologyElement e) { return new JSONArray(new double[] { round(e.centroid().getX()), round(e.centroid().getY()) }); }
  static double round(double d) { return Math.round(d * 1e5) / 1e5; }
  static JSONObject dump(Context c) {
    Topology t = topo(c); JSONObject r = new JSONObject(); r.put("use", c.board().defaultSite().toString());
    for (SiteType s : SiteType.values()) { JSONArray l = new JSONArray(); for (TopologyElement e : t.getGraphElements(s)) { JSONObject o = new JSONObject(); o.put("label", e.label()); o.put("xy", xy(e)); if (e.centroid3D().z() != 0) o.put("z", e.centroid3D().z()); o.put("row", e.row()); o.put("col", e.col()); o.put("phase", e.phase()); if (s != SiteType.Vertex) { JSONArray vs = new JSONArray(); for (Vertex v : e.vertices()) vs.put(v.index()); o.put("vs", vs); } JSONArray orth = new JSONArray(); for (TopologyElement q : e.orthogonal()) orth.put(q.index()); o.put("orth", orth); l.put(o); } r.put(s.toString(), l); }
    return r;
  }
  static JSONObject position(Context c) {
    JSONObject r = new JSONObject(); ContainerState cs = c.containerState(0);
    for (SiteType t : c.game().isGraphGame() || c.game().requiresLocalState() && false ? SiteType.values() : new SiteType[] { c.board().defaultSite() }) for (int s = 0; s < topo(c).getGraphElements(t).size(); s++) {
      int n = cs.sizeStack(s, t); if (n == 0 || cs.what(s, t) == 0 && !c.game().isStacking()) continue; JSONArray st = new JSONArray();
      for (int l = 0; l < Math.max(1, c.game().isStacking() ? n : 1); l++) { int w = c.game().isStacking() ? cs.what(s, l, t) : cs.what(s, t); if (w == 0) continue; JSONObject o = new JSONObject(); o.put("who", c.game().isStacking() ? cs.who(s, l, t) : cs.who(s, t)); o.put("what", c.components()[w].getNameWithoutNumber()); int state = c.game().isStacking() ? cs.state(s, l, t) : cs.state(s, t); if (state != 0) o.put("state", state); if (c.game().requiresCount() && !c.game().isStacking()) o.put("count", cs.count(s, t)); st.put(o); }
      if (st.length() > 0) r.put(t == c.board().defaultSite() ? "" + s : t.toString().charAt(0) + "" + s, st);
    }
    return r;
  }
  static final String[][] KINDS = { { "(not %s)", "Not", "game.functions.booleans.math.Not" }, { "(+ %s 0)", "+", "game.functions.ints.math.Add" }, { "(if (> (count Moves) -1) %s)", "If", "game.functions.region.math.If" }, { "(difference %s -99999)", "Difference", "game.functions.intArray.math.Difference" }, { "(+ %s 0.0)", "+", "game.functions.floats.math.Add" } };
  static Object eval(Game g, Context c, String e, JSONObject j) {
    if (e.equals("=moves")) { TreeSet<String> s = new TreeSet<>(Tool::order); for (Move m : legal(c)) s.add(name(c, m)); return String.join(" ", s); }
    if (e.startsWith("=moves ")) { TreeSet<String> s = new TreeSet<>(Tool::order); for (Move m : legal(c)) if (name(c, m).startsWith(e.substring(7) + "-")) s.add(name(c, m)); return String.join(" ", s); }
    if (e.equals("=count")) return "" + legal(c).size();
    if (e.equals("=mover")) return "P" + c.state().mover();
    if (e.equals("=status")) return status(c);
    if (e.equals("=scores")) { StringBuilder b = new StringBuilder(); for (int p = 1; p <= g.players().count(); p++) b.append(p > 1 ? " " : "").append(c.score(p)); return b.toString(); }
    String problem = "";
    for (String[] k : KINDS) {
      String src = k[0].replace("%s", e); 
      try {
        Description d = new Description(j.optString("defines", "") + "\n" + src); d.setRaw(d.raw()); Report rep = new Report();
        parser.Expander.expand(d, new main.options.UserSelections(new ArrayList<String>()), rep, false);
        if (rep.isError()) { problem = rep.errors().toString(); continue; }
        Object o = Compiler.compileObject(d.expanded(), k[1], k[2], rep); if (o == null) { problem = rep.errors().toString(); continue; }
        if (o instanceof BooleanFunction) { ((BooleanFunction) o).preprocess(g); return ((BooleanFunction) o).eval(c) ? "false" : "true"; }
        if (o instanceof IntFunction) { ((IntFunction) o).preprocess(g); int v = ((IntFunction) o).eval(c); return "" + v; }
        if (o instanceof RegionFunction) { RegionFunction f = (RegionFunction) o; f.preprocess(g); SiteType t = f.type(g) == null ? c.board().defaultSite() : f.type(g); int[] v = f.eval(c).sites(); List<String> l = new ArrayList<>(); for (int s : v) l.add(label(c, t, s)); Collections.sort(l, Tool::order); return "{" + String.join(" ", l) + "}"; }
        if (o instanceof IntArrayFunction) { ((IntArrayFunction) o).preprocess(g); int[] v = ((IntArrayFunction) o).eval(c); StringBuilder b = new StringBuilder("["); for (int s : v) b.append(b.length() > 1 ? " " : "").append(s); return b + "]"; }
        if (o instanceof FloatFunction) { ((FloatFunction) o).preprocess(g); return "" + ((FloatFunction) o).eval(c); }
      } catch (Throwable t) { problem = t + " " + (t.getStackTrace().length > 0 ? t.getStackTrace()[0] : ""); }
    }
    return "ERROR " + problem;
  }
  static int order(String a, String b) { String x = a.replaceAll("([0-9]+)", "00000$1").replaceAll("0*([0-9]{5})", "$1"), y = b.replaceAll("([0-9]+)", "00000$1").replaceAll("0*([0-9]{5})", "$1"); return x.compareTo(y); }
}
