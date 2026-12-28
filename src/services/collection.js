import { supabase } from '../lib/supabase';

export const offline = error => /network|fetch failed|failed to fetch|offline|timed? ?out|internet/i.test(error?.message);

async function request(run) {
  try {
    const { data, error } = await run();
    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
}

export function collection(table, completion) {
  const rows = () => supabase.from(table);
  const own = (query, user, id) => query.eq('user_id', user).eq('id', id);
  const update = (user, id, values) => request(() =>
    own(rows().update(values), user, id).select().single());
  return {
    table,
    completion,
    fetch: user => request(async () => {
      const data = [];
      for (;;) {
        const { data: page, error } = await rows().select().eq('user_id', user)
          .order('id').range(data.length, data.length + 499);
        if (error) return { data: null, error };
        data.push(...page);
        if (page.length < 500) return { data, error: null };
      }
    }),
    create: (user, id, values) => request(() =>
      rows().upsert({ ...values, id, user_id: user }).select().single()),
    update,
    delete: (user, id) => request(() => own(rows().delete(), user, id)),
    toggle: (user, id, values) => update(user, id, values),
  };
}
