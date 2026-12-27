import { player } from '../config/player.js'
import { world } from '../config/world.js'
import { clamp } from '../utils/clamp.js'
import { keysMap } from './keyboard.js'

const { map, mapWidth } = world

const canMove = (x, y) => map[y * mapWidth + x] === 0

export const movePlayer = (deltaTime) => {
  const { state, stamina, jump, camera, speed } = player
  const { eyeHeight, pitchSpeed, pitchLimit } = camera

  let nextX = player.x
  let nextY = player.y
  let moveSpeed = speed.walk
  let moveX = 0
  let moveY = 0

  const isMoving =
    keysMap.KeyW ||
    keysMap.KeyS ||
    keysMap.KeyA ||
    keysMap.KeyD

  const isRunning = keysMap.ShiftLeft && state.moving
  const isCrouching = keysMap.ControlLeft || keysMap.KeyC

  state.moving = isMoving
  state.running = isRunning && stamina.current > 0
  state.crouching = isCrouching && !state.running && !state.jumping

  if (state.running) {
    moveSpeed = speed.run
    stamina.current -= stamina.drainRate * deltaTime
  } else if (state.crouching) {
    moveSpeed = speed.crouch
  }

  if (!isRunning) {
    stamina.current += stamina.recoveryRate * deltaTime
  }

  stamina.current = clamp(stamina.current, 0, 100)

  const canJump =
    !state.jumping &&
    !state.crouching &&
    eyeHeight.current >= eyeHeight.stand -0.05

  if (keysMap.Space && canJump) {
    jump.velocity = jump.force
    state.jumping = true
  }

  if (state.jumping) {
    jump.velocity -= jump.gravity * deltaTime
    eyeHeight.current += jump.velocity * deltaTime

    if (jump.velocity < 0 && eyeHeight.current <= eyeHeight.stand) {
      state.jumping = false
      eyeHeight.current = eyeHeight.stand
    }
  }

  const dirX = Math.cos(player.angle)
  const dirY = Math.sin(player.angle)

  const perpX = -dirY
  const perpY = dirX

  if (keysMap.KeyW) {
    moveX += dirX
    moveY += dirY
  }

  if (keysMap.KeyS) {
    moveX -= dirX
    moveY -= dirY
  }

  if (keysMap.KeyA) {
    moveX -= perpX
    moveY -= perpY
  }

  if (keysMap.KeyD) {
    moveX += perpX
    moveY += perpY
  }

  const moveLength = Math.hypot(moveX, moveY)

  if (moveLength > 0) {
    nextX += (moveX / moveLength) * moveSpeed * deltaTime
    nextY += (moveY / moveLength) * moveSpeed * deltaTime
  }

  if (keysMap.ArrowUp) {
    camera.pitch = clamp(camera.pitch + pitchSpeed * deltaTime, -pitchLimit, pitchLimit)
  }

  if (keysMap.ArrowDown) {
    camera.pitch = clamp(camera.pitch - pitchSpeed * deltaTime, -pitchLimit, pitchLimit)
  }

  if (keysMap.ArrowLeft) player.angle -= speed.turn * deltaTime
  if (keysMap.ArrowRight) player.angle += speed.turn * deltaTime

  const currentX = Math.floor(player.x)
  const currentY = Math.floor(player.y)

  const nextTileX = Math.floor(nextX)
  const nextTileY = Math.floor(nextY)

  if (canMove(nextTileX, currentY)) {
    player.x = nextX
  }

  if (canMove(currentX, nextTileY)) {
    player.y = nextY
  }
}