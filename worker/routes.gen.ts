// مولَّد تلقائيًا من scripts/cf-routes.mjs — لا تعدّله يدويًا
import * as r0 from "../src/app/api/admin/login/route";
import * as r1 from "../src/app/api/admin/push-test/route";
import * as r2 from "../src/app/api/admin/status/route";
import * as r3 from "../src/app/api/auth/forgot/route";
import * as r4 from "../src/app/api/auth/google/callback/route";
import * as r5 from "../src/app/api/auth/google/route";
import * as r6 from "../src/app/api/auth/login/route";
import * as r7 from "../src/app/api/auth/logout-all/route";
import * as r8 from "../src/app/api/auth/logout/route";
import * as r9 from "../src/app/api/auth/providers/route";
import * as r10 from "../src/app/api/auth/register/route";
import * as r11 from "../src/app/api/auth/reset/route";
import * as r12 from "../src/app/api/auth/restore/route";
import * as r13 from "../src/app/api/auth/verify/route";
import * as r14 from "../src/app/api/booklets/route";
import * as r15 from "../src/app/api/client-error/route";
import * as r16 from "../src/app/api/cron/digest/route";
import * as r17 from "../src/app/api/cron/telegram/route";
import * as r18 from "../src/app/api/my-mistakes/route";
import * as r19 from "../src/app/api/practice/complete/route";
import * as r20 from "../src/app/api/push/cron/route";
import * as r21 from "../src/app/api/push/key/route";
import * as r22 from "../src/app/api/push/ping/route";
import * as r23 from "../src/app/api/push/prefs/route";
import * as r24 from "../src/app/api/push/subscribe/route";
import * as r25 from "../src/app/api/report/route";
import * as r26 from "../src/app/api/review/route";
import * as r27 from "../src/app/api/social/facebook/callback/route";
import * as r28 from "../src/app/api/social/facebook/start/route";
import * as r29 from "../src/app/api/social/facebook/test/route";
import * as r30 from "../src/app/api/social/linkedin/callback/route";
import * as r31 from "../src/app/api/social/linkedin/start/route";
import * as r32 from "../src/app/api/social/linkedin/try/route";
import * as r33 from "../src/app/api/unsubscribe/route";
import * as r34 from "../src/app/api/user/email-prefs/route";
import * as r35 from "../src/app/api/user/email/route";
import * as r36 from "../src/app/api/user/gems/route";
import * as r37 from "../src/app/api/user/migrate-gems/route";
import * as r38 from "../src/app/api/user/password/route";
import * as r39 from "../src/app/api/user/progress/route";
import * as r40 from "../src/app/api/user/route";
import * as r41 from "../src/app/api/user/spend-gems/route";
import * as r42 from "../src/app/api/version/route";

export const ROUTES: Record<string, Record<string, unknown>> = {
  "/api/admin/login": r0,
  "/api/admin/push-test": r1,
  "/api/admin/status": r2,
  "/api/auth/forgot": r3,
  "/api/auth/google/callback": r4,
  "/api/auth/google": r5,
  "/api/auth/login": r6,
  "/api/auth/logout-all": r7,
  "/api/auth/logout": r8,
  "/api/auth/providers": r9,
  "/api/auth/register": r10,
  "/api/auth/reset": r11,
  "/api/auth/restore": r12,
  "/api/auth/verify": r13,
  "/api/booklets": r14,
  "/api/client-error": r15,
  "/api/cron/digest": r16,
  "/api/cron/telegram": r17,
  "/api/my-mistakes": r18,
  "/api/practice/complete": r19,
  "/api/push/cron": r20,
  "/api/push/key": r21,
  "/api/push/ping": r22,
  "/api/push/prefs": r23,
  "/api/push/subscribe": r24,
  "/api/report": r25,
  "/api/review": r26,
  "/api/social/facebook/callback": r27,
  "/api/social/facebook/start": r28,
  "/api/social/facebook/test": r29,
  "/api/social/linkedin/callback": r30,
  "/api/social/linkedin/start": r31,
  "/api/social/linkedin/try": r32,
  "/api/unsubscribe": r33,
  "/api/user/email-prefs": r34,
  "/api/user/email": r35,
  "/api/user/gems": r36,
  "/api/user/migrate-gems": r37,
  "/api/user/password": r38,
  "/api/user/progress": r39,
  "/api/user": r40,
  "/api/user/spend-gems": r41,
  "/api/version": r42,
};
