#!/usr/bin/env node
import PrimeGame from "../src/games/primeGame.js";
import startRound from "../src/index.js";

const primeGame = new PrimeGame();
startRound(primeGame);
