 public class MailTruck {

    boolean active = false;

    int timer = 0;

    public void activate() {

        active = true;

        timer = 1800;
    }

    public void update() {

        if(active) {

            timer--;

            if(timer <= 0) {
                active = false;
            }
        }
    }
}