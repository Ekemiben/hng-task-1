// Simple in-memory storage keyed by sha256 hash
const store = new Map();

function save(item) {
  // item must include id
  store.set(item.id, item);
}

function get(id) {
  return store.get(id);
}

function getAll() {
  return Array.from(store.values());
}

function deleteItem(id) {
  return store.delete(id);
}

module.exports = {
  save,
  get,
  getAll,
  delete: deleteItem
};
