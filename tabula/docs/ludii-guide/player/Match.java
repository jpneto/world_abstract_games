import java.io.File;
import java.util.List;
import game.Game;
import other.AI;
import other.GameLoader;
import other.RankUtils;
import other.context.Context;
import other.trial.Trial;
import utils.RandomAI;

/** java Match game.lud 20: twenty games between SmallPlayer and Ludii's random player. */
public class Match {
    public static void main(String[] args) {
        Game game = GameLoader.loadGameFromFile(new File(args[0]));
        double points = 0; int games = Integer.parseInt(args[1]);
        for (int n = 0; n < games; n++) {
            AI small = new SmallPlayer(), random = new RandomAI();
            int seat = n % 2 + 1;                                // take turns at beginning
            List<AI> players = seat == 1 ? List.of(small, random) : List.of(random, small);
            Context context = new Context(game, new Trial(game));
            game.start(context);
            for (int p = 1; p <= 2; p++) players.get(p - 1).initAI(game, p);
            while (!context.trial().over()) {
                int agent = context.state().playerToAgent(context.state().mover());
                game.apply(context, players.get(agent - 1).selectAction(game, context, 0.1, -1, -1));
            }
            points += (RankUtils.agentUtilities(context)[seat] + 1) / 2;     // 1 a win, a half a draw, 0 a loss
        }
        System.out.println(game.name() + ": " + points + " points in " + games + " games");
    }
}
