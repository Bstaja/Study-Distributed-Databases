<script>
  let rows = [];
  let loading = true;

  fetch("http://localhost:3000/data")
    .then(r => r.json())
    .then(data => {
      rows = data;
      loading = false;
    });
</script>

<main class="min-h-screen bg-gray-100 p-10">
  <h1 class="text-4xl font-extrabold mb-8 text-gray-800">
    Proiect BDMD
  </h1>

  {#if loading}
    <p class="text-gray-500 text-lg">Loading data, please wait...</p>
  {:else}
    <div class="overflow-x-auto shadow-lg rounded-lg">
      <table class="w-full text-left border-collapse">
        <thead class="bg-blue-100">
          <tr>
            <th class="px-6 py-3 text-gray-700 font-medium uppercase tracking-wider">Nr. Crt</th>
            <th class="px-6 py-3 text-gray-700 font-medium uppercase tracking-wider">Tara</th>
            <th class="px-6 py-3 text-gray-700 font-medium uppercase tracking-wider">Capitala</th>
            <th class="px-6 py-3 text-gray-700 font-medium uppercase tracking-wider">Populatie</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          {#each rows as r, i}
            <tr class="hover:bg-gray-50 transition-colors duration-150">
              <td class="px-6 py-4">{i + 1}</td>
              <td class="px-6 py-4">{r.tara}</td>
              <td class="px-6 py-4">{r.capitala}</td>
              <td class="px-6 py-4">{r.populatie}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</main>
