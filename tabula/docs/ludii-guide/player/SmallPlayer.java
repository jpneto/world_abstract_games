import java.util.concurrent.ThreadLocalRandom;
import game.Game;
import main.collections.FastArrayList;
import other.AI;
import other.RankUtils;
import other.context.Context;
import other.move.Move;

/** Plays random games after every legal move, and chooses the move that does best. */
public class SmallPlayer extends AI {
    private int me;                                  // the number of the player that we are

    public SmallPlayer() { friendlyName = "Small Player"; }

    @Override public void initAI(Game game, int playerID) { me = playerID; }

    @Override public boolean supportsGame(Game game) {
        return game.isAlternatingMoveGame() && !game.hiddenInformation();
    }

    @Override public Move selectAction(Game game, Context context, double maxSeconds, int maxIterations, int maxDepth) {
        FastArrayList<Move> moves = game.moves(context).moves();
        double[] total = new double[moves.size()];   // the sum of the results after each move
        int[] games = new int[moves.size()];         // how many games were played after it
        long stop = maxSeconds > 0 ? System.currentTimeMillis() + (long) (1000 * maxSeconds) : Long.MAX_VALUE;
        int most = maxIterations > 0 ? maxIterations : Integer.MAX_VALUE;

        for (int n = 0; n < most && System.currentTimeMillis() < stop && !wantsInterrupt; n++) {
            int i = mostPromising(total, games, n);
            Context copy = copyContext(context);     // never touch the real game
            game.apply(copy, moves.get(i));
            if (!copy.trial().over())
                game.playout(copy, null, 1.0, null, 0, 1000, ThreadLocalRandom.current());
            total[i] += RankUtils.agentUtilities(copy)[me];      // 1 a win, 0 a draw, -1 a loss
            games[i]++;
        }

        int best = 0;
        for (int i = 1; i < games.length; i++) if (games[i] > games[best]) best = i;
        return moves.get(best);
    }

    /** Every move once; then the one with the best mix of a good average and few games so far. */
    private static int mostPromising(double[] total, int[] games, int n) {
        int best = 0; double highest = Double.NEGATIVE_INFINITY;
        for (int i = 0; i < games.length; i++) {
            if (games[i] == 0) return i;
            double value = total[i] / games[i] + Math.sqrt(2 * Math.log(n) / games[i]);
            if (value > highest) { highest = value; best = i; }
        }
        return best;
    }
}
