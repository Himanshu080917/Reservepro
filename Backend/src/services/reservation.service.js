async function reserveSlot(slotId, userId) {
  return { success: true, slotId, userId };
}

module.exports = { reserveSlot };
