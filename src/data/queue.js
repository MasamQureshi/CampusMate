export function applyChange(rows, { id, action, values }) {
  if (action === 'delete') return rows.filter(row => row.id !== id);
  if (action === 'create') return [...rows.filter(row => row.id !== id), { ...values, id }];
  return rows.map(row => row.id === id ? { ...row, ...values } : row);
}

export function settle(state, result) {
  const [change, ...rest] = state.pending;
  if (result.error) {
    return { rows: state.rows, pending: rest.filter(item => item.id !== change.id) };
  }
  return {
    rows: applyChange(state.rows, { ...change, values: result.data }),
    pending: rest,
  };
}
