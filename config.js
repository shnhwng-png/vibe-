/* ────────────────────────────────────────────────
   Supabase 연결 설정
   ────────────────────────────────────────────────
   - 이 파일 한 곳에서만 키/URL을 관리합니다.
   - 키를 바꿀 일이 생기면 여기만 수정하면 됩니다.

   ⚠️ 주의
   - 아래 KEY 는 "공개(publishable) 키" 입니다. 브라우저에 노출돼도
     괜찮게 설계된 키이며, 실제 보안은 Supabase의 RLS 정책이 담당합니다.
   - 절대 secret / service_role 키는 이 파일에 넣지 마세요.
     (그 키는 서버에서만 사용해야 합니다.)
──────────────────────────────────────────────── */

window.SUPABASE_CONFIG = {
  URL: "https://jvmpkxsudcacqeoizvfl.supabase.co",
  KEY: "sb_publishable_0yX0hmZgamWRuAmzK5Yk9w_7kPZGCZE",
  TABLE: "inquiries"
};
