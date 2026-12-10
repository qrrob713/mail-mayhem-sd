public class PWRBarrel {

    int x;
    int y;

    int damage = 20;

    public void hitBoss(GarbageBoss boss) {

        boss.damage(damage);
    }
}