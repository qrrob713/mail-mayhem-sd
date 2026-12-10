public class Dog {

    int x;
    int y;

    int speed = 2;

    public Dog(int x,int y) {

        this.x = x;
        this.y = y;
    }

    public void chase(Mailman player) {

        if(player.x > x) {
            x += speed;
        }

        if(player.x < x) {
            x -= speed;
        }
    }
    updateDogs()
    if(mailTruckTimer > 0){
    return;
}
}