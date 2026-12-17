#!/usr/bin/env node
import CalcGame from "../src/games/calcGame.js";
import startRound from "../src/index.js";

const calcGame = new CalcGame();
startRound(calcGame);
