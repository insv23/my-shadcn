import { createEnv } from "@t3-oss/env-core"
import { z } from "zod"

export const env = createEnv({
	clientPrefix: "VITE_",
	client: {
		VITE_AUTH_API_URL: z.url("Auth API URL 必须是一个有效的 URL"),
	},
	runtimeEnv: import.meta.env,
	emptyStringAsUndefined: true,
})
