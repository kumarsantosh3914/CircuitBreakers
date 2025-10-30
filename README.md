# Circuit Breaker Demo (Node.js + Redis Pub/Sub)

Small demo with two services:
- `profile` (downstream) serves `/profiles/:id`
- `post` (upstream) serves `/posts/:id` and calls `profile`

Circuit state is kept in Redis as a simple key (`cb:profile`) and broadcast via Pub/Sub so all `post` instances react instantly.

## Prerequisites
- Node 18+
- Redis 7+ (local or managed)

Run Redis locally with Docker:
```
docker run -p 6379:6379 --name redis -d redis:7
```

## Install
```
npm install
```

## Run
Open two terminals:
```
npm run dev:profile   # starts profile on 4001
npm run dev:post      # starts post on 4000
```

Health checks:
```
curl http://localhost:4001/        # "OK"
curl http://localhost:4000/health  # "ok"
```

## Test (Circuit Closed → real call)
```
curl http://localhost:4000/posts/123
```
Expected: JSON with `author.name` = "Santosh Kumar".

## Toggle Circuit
Option A: start admin (port 4100) and use HTTP:
```
ts-node src/circuit/admin.ts
curl -X POST http://localhost:4100/circuits/profile/open   # open (use fallback)
curl -X POST http://localhost:4100/circuits/profile/close  # close (real call)
```

Option B: via redis-cli directly:
```
redis-cli set cb:profile open
redis-cli publish circuit:events '{"key":"cb:profile","state":"open"}'

redis-cli set cb:profile closed
redis-cli publish circuit:events '{"key":"cb:profile","state":"closed"}'
```

## Verify Fallback (Circuit Open)
```
curl http://localhost:4000/posts/123
```
Expected: `author` becomes `{ id, name: "unknown", bio: "Profile unavailable" }`.

## Notes
- Config is in `src/config/index.ts`.
- Circuit helpers live in `src/circuit/` (`circuitStore`, `withCircuit`).
- This demo focuses on a manual OPEN/CLOSE. You can extend it with failure counters and half-open windows using Redis TTLs.

----------------------------------------------------------------------------------------------------------------------------------

<p align="center">
  <img src="https://github.com/user-attachments/assets/7c3a5021-172f-4497-b9b7-911b9e7760f9" width="48%" />
  <img src="https://github.com/user-attachments/assets/1cb46363-9e9c-4434-b242-ed4a470b99ce" width="48%" />
</p>

