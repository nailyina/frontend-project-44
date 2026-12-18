#!/usr/bin/env node
import ProgressionGame from "../src/games/progressionGame.js";
import startRound from "../src/index.js";

const progressionGame = new ProgressionGame();
startRound(progressionGame);
