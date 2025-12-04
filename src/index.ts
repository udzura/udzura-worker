/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
import mod from './fib.wasm';
const importObject = {};
const instance = await WebAssembly.instantiate(mod, importObject);

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const fib = instance.exports.fib as (n: number) => number;
		const n = Number(request.url.split('/').pop());
		if (isNaN(n) || n <= 0 || n > 20) {
			return new Response(`Unsupported or invalid number: ${n}; please access e.g. ./1`, { status: 400 });
		}
		console.log(`fib(${n}) =`);
		const answer = fib(n);
		console.log(`${answer}`);
		return new Response(`fib(${n}) = ${answer}\n`);
	},
} satisfies ExportedHandler<Env>;
