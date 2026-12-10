import java.awt.event.KeyAdapter;
import java.awt.event.KeyEvent;

public class KeyHandler extends KeyAdapter {

    Mailman player;

    public KeyHandler(Mailman player) {

        this.player = player;
    }

    @Override
    public void keyPressed(KeyEvent e) {

        int code = e.getKeyCode();

        if(code == KeyEvent.VK_A) {
            player.moveLeft();
        }

        if(code == KeyEvent.VK_D) {
            player.moveRight();
        }

        if(code == KeyEvent.VK_SPACE) {
            player.jump();
        }
    }
}