#!/usr/bin/env node
import GcdGame from "../src/games/gcdGame.js";
import startRound from "../src/index.js";

const gcdGame = new GcdGame();
startRound(gcdGame);
