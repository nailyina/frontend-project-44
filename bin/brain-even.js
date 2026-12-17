#!/usr/bin/env node
import EvenGame from "../src/games/evenGame.js";
import startRound from "../src/index.js";

const evenGame = new EvenGame();
startRound(evenGame);
