export default {
	async fetch(request, env) {
		const corsHeaders = {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type"
		};

		if (request.method === "OPTIONS") {
			return new Response(null, {
				headers: corsHeaders
			});
		}

		if (request.method === "POST") {
			const { message, history = [] } = await request.json();

			const response = await env.AI.run(
				"@cf/meta/llama-3.3-70b-instruct-fp8-fast",
				{
					messages: [
						{ role: "system", content: "You are a helpful shopping assistant." },
						...history,
						{ role: "user", content: message }
					]
				}
			);

			return Response.json(
				{ reply: response.response },
				{ headers: corsHeaders }
			);
		}

		return new Response("AI Worker is running", {
			headers: corsHeaders
		});
	}
};
