<!-- Placeholder home for step 1; the homepage (HOME-01) is built in roadmap step 2. -->
<script lang="ts">
	import { siteMessages } from '#lib/site/messages.js';

	const messages = siteMessages.home;
</script>

<svelte:head>
	<title>{messages.title}</title>
</svelte:head>

<section class="section">
	<div class="container">
		<h1 class="display" lang="en">
			{messages.heading} <em>{messages.headingEmphasis}</em>
		</h1>
		<p class="lead">{messages.lead}</p>
	</div>
</section>
