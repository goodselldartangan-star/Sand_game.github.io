// Only sand is an eligible dig target. Air and water are never selectable.
export function isDigTargetCell(cell) {
  return cell === 1;
}
