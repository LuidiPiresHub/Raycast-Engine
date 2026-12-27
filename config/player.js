import { degToRad } from '../utils/degToRad.js'

export const player = {
  x: 2,
  y: 4.5,
  angle: degToRad(0),
  radius: 0.2,

  speed: {
    walk: 3,
    run: 6,
    crouch: 1,
    turn: 3,
  },

  jump: {
    velocity: 0,
    force: 3.5,
    gravity: 12,
  },

  stamina: {
    current: 100,
    drainRate: 10,
    recoveryRate: 15,
  },

  state: {
    moving: false,
    running: false,
    crouching: false,
    jumping: false,
  },

  camera: {
    pitch: 0,
    pitchLimit: degToRad(90),
    pitchSpeed: 3,

    fov: {
      current: degToRad(80),
      walk: degToRad(80),
      run: degToRad(100),
      crouch: degToRad(70),
    },

    eyeHeight: {
      current: 1,
      stand: 1,
      crouch: 0.5,
    },
  },
}