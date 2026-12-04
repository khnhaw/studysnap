# StudySnap Security Specification (Phase 0)

## 1. Data Invariants
1. Every document under `/users/{userId}` and its subcollections (`customCards`, `subjectProgress`) belongs strictly to the authenticated, email-verified user whose `request.auth.uid == userId`.
2. Users can never list `/users` (preventing cross-user PII enumeration).
3. All `uid` fields in payloads must match `request.auth.uid` and remain immutable after creation.
4. `createdAt` must equal `request.time` on creation and remain immutable on updates; `updatedAt` must equal `request.time` on both creation and updates.
5. `grade` must be one of `['ม.1', 'ม.2', 'ม.3', 'ม.4', 'ม.5', 'ม.6']`, and `subjectId` must be one of `['chemistry', 'math', 'biology', 'english']`.
6. Every string field is bounded with explicit `.size()` limits, and bounded arrays (`selectedSubjects`, `savedSummaries`, `completedSteps`) have explicit size caps (`<= 4` or `<= 10`).

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated read** on `/users/userA` -> `PERMISSION_DENIED`.
2. **Cross-user read** by `userB` on `/users/userA` -> `PERMISSION_DENIED`.
3. **Collection list scraping** on `/users` by any signed-in user -> `PERMISSION_DENIED`.
4. **Unverified email write** (`email_verified == false`) on `/users/userA` -> `PERMISSION_DENIED`.
5. **Identity spoofing** creating `/users/userA` with `uid: "userB"` -> `PERMISSION_DENIED`.
6. **Shadow / ghost field injection** creating `/users/userA` with extra `isAdmin: true` -> `PERMISSION_DENIED`.
7. **Oversized ID poisoning** on `/users/{1500_char_id}` -> `PERMISSION_DENIED`.
8. **Invalid grade enum** (`grade: "ป.6"`) on `/users/userA` -> `PERMISSION_DENIED`.
9. **Array overflow** (`selectedSubjects` with 20 items) -> `PERMISSION_DENIED`.
10. **Immutable field tampering** changing `uid` or `createdAt` during update -> `PERMISSION_DENIED`.
11. **Client-forged timestamp** (`updatedAt` != `request.time`) -> `PERMISSION_DENIED`.
12. **Cross-user subcollection write** by `userB` to `/users/userA/customCards/card1` -> `PERMISSION_DENIED`.
