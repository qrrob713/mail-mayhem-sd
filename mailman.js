import java.awt.*;

public class Mailman {

    int x = 100;
    int y = 500;

    int width = 32;
    int height = 48;

    int speed = 5;

    boolean jumping = false;

    int velocityY = 0;

    int envelopes = 0;

    public void update() {

        y += velocityY;

        if(y < 500) {
            velocityY += 1;
        }
        else {
            y = 500;
            jumping = false;
        }
    }

    public void moveLeft() {
        x -= speed;
    }

    public void moveRight() {
        x += speed;
    }

    public void jump() {

        if(!jumping) {
            jumping = true;
            velocityY = -15;
        }
    }

    public void draw(Graphics g) {

        g.setColor(Color.BLUE);
        g.fillRect(x, y, width, height);

        g.setColor(Color.WHITE);

        g.fillRect(x+8,y+8,16,16);
    }
}