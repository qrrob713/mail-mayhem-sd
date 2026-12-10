import java.awt.*;

public class Envelope {

    int x;
    int y;

    Rectangle hitbox;

    public Envelope(int x,int y) {

        this.x = x;
        this.y = y;

        hitbox = new Rectangle(x,y,16,16);
    }
}