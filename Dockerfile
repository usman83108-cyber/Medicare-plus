FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock bunfig.toml .bun-version ./

RUN bun install --frozen-lockfile

COPY . .

ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_PUBLISHABLE_KEY

ENV NODE_ENV=production
ENV NITRO_PRESET=node-server
ENV PORT=10000
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

RUN bun run build

EXPOSE 10000

CMD ["bun", "run", "start"]
