// Supabase Client Integration for Pagoda Online (Chùa Online)
(function() {
  const SUPABASE_URL = 'https://bnvnjuqsekqwqmoiqvcl.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJudm5qdXFzZWtxd3Ftb2lxdmNsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1NzgyNzMsImV4cCI6MjExMDE1NDI3M30.2oPn0x5HMVkj8_5TYpHEDAL11RCBEoCeKth2Z--kJ4s';

  let sb = null;

  function getClient() {
    if (!sb && window.supabase && window.supabase.createClient) {
      try {
        sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      } catch (err) {
        console.warn('Failed to initialize Supabase client:', err);
      }
    }
    return sb;
  }

  window.PagodaDB = {
    getClient,
    isReady: () => !!getClient(),

    // 1. Sổ Cầu An & Cầu Siêu (Prayers)
    async getPrayers(type = 'all', limit = 20) {
      const client = getClient();
      if (!client) return { data: [], error: 'No client' };
      let query = client.from('pagoda_prayers').select('*').order('created_at', { ascending: false }).limit(limit);
      if (type && type !== 'all') {
        query = query.eq('prayer_type', type);
      }
      return await query;
    },

    async addPrayer(prayer) {
      const client = getClient();
      if (!client) return { error: 'No client' };
      const res = await client.from('pagoda_prayers').insert([prayer]).select();
      window.PagodaDB.incrementStat('total_incense', 1);
      return res;
    },

    async likePrayer(id) {
      const client = getClient();
      if (!client) return;
      const { data } = await client.from('pagoda_prayers').select('likes_count').eq('id', id).single();
      const newCount = ((data && data.likes_count) || 0) + 1;
      return await client.from('pagoda_prayers').update({ likes_count: newCount }).eq('id', id);
    },

    // 2. Thả Hoa Đăng (River Lanterns)
    async getLanterns(limit = 40) {
      const client = getClient();
      if (!client) return { data: [] };
      return await client.from('pagoda_lanterns').select('*').order('created_at', { ascending: false }).limit(limit);
    },

    async addLantern(lantern) {
      const client = getClient();
      if (!client) return { error: 'No client' };
      const res = await client.from('pagoda_lanterns').insert([lantern]).select();
      window.PagodaDB.incrementStat('total_lanterns', 1);
      return res;
    },

    listenToLanterns(callback) {
      const client = getClient();
      if (!client || !client.channel) return null;
      try {
        const channel = client.channel('pagoda-lanterns-live')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'pagoda_lanterns' }, payload => {
            if (callback && payload.new) callback(payload.new);
          })
          .subscribe();
        return channel;
      } catch (e) {
        console.warn('Realtime subscription error:', e);
        return null;
      }
    },

    // 3. Sổ Vàng Công Đức (Merits)
    async getMerits(limit = 25) {
      const client = getClient();
      if (!client) return { data: [] };
      return await client.from('pagoda_merits').select('*').order('created_at', { ascending: false }).limit(limit);
    },

    async addMerit(merit) {
      const client = getClient();
      if (!client) return { error: 'No client' };
      return await client.from('pagoda_merits').insert([merit]).select();
    },

    // 4. Lịch Sử Xin Xăm (Fortune Draws)
    async saveFortuneDraw(fortune) {
      const client = getClient();
      if (!client) return;
      return await client.from('pagoda_fortunes').insert([fortune]).select();
    },

    // 5. Thống Kê Toàn Cầu (Global Stats)
    async getGlobalStats() {
      const client = getClient();
      if (!client) return { data: { total_chants: 108000, total_incense: 8520, total_lanterns: 3640, total_visits: 18900 } };
      const { data, error } = await client.from('pagoda_global_stats').select('*').eq('id', 'main').single();
      if (error || !data) {
        return { data: { total_chants: 108000, total_incense: 8520, total_lanterns: 3640, total_visits: 18900 } };
      }
      return { data };
    },

    async incrementStat(key, amount = 1) {
      const client = getClient();
      if (!client) return;
      try {
        const { data } = await client.from('pagoda_global_stats').select(key).eq('id', 'main').single();
        if (data) {
          const val = (Number(data[key]) || 0) + amount;
          await client.from('pagoda_global_stats').update({ [key]: val, updated_at: new Date().toISOString() }).eq('id', 'main');
        }
      } catch (e) {}
    }
  };
})();
