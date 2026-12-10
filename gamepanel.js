import javax.swing.*;
import java.awt.*;

public class GamePanel extends JPanel implements Runnable {

    final int WIDTH = 1280;
    final int HEIGHT = 720;

    Thread gameThread;

    Mailman player = new Mailman();

    public GamePanel() {

        setPreferredSize(new Dimension(WIDTH, HEIGHT));
        setBackground(Color.CYAN);

        addKeyListener(new KeyHandler(player));

        setFocusable(true);
    }

    public void startGameThread() {
        gameThread = new Thread(this);
        gameThread.start();
    }

    @Override
    public void run() {

        while(gameThread != null) {

            update();

            repaint();

            try {
                Thread.sleep(16);
            }
            catch(Exception e) {}
        }
    }

    public void update() {

        player.update();
    }

    @Override
    protected void paintComponent(Graphics g) {

        super.paintComponent(g);

        player.draw(g);
    }
}