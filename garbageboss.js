public class GarbageBoss {

    int health = 100;

    boolean defeated = false;

    public void damage(int amount) {

        health -= amount;

        if(health <= 0) {

            health = 0;

            defeated = true;
        }
    }
}