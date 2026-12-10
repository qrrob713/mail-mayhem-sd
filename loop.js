if(boss.defeated) {

    currentLoop++;

    boss.health += 50;

    dogSpeed++;

    obstacleCount += 5;

    loadNextNeighborhood();
}