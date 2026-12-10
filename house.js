import java.awt.*;

public class House {

    Rectangle box;

    boolean delivered = false;

    public House(int x, int y) {
        box = new Rectangle(x,y,64,64);
    }

    public void deliverMail(Mailman player) {

        if(!delivered) {

            delivered = true;

            player.envelopes += 5;
        }
    }
}