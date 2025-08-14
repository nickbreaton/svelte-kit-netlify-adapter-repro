<script>
    import { getRemoteData } from "$lib/data.remote";
</script>

<svelte:boundary>
    {#snippet pending()}
        <p>Loading remote data...</p>
    {/snippet}

    {#snippet failed()}
        <p>Failed to load remote data.</p>
    {/snippet}

    <p>Remote data: {await getRemoteData()}</p>
</svelte:boundary>
