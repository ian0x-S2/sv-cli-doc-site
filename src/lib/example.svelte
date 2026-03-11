<script>
	let counter = $state({ count: 0 });

	function externalLibraryFunction(data) {
		// External function that cannot handle proxies
		// Receives plain object from $state.snapshot()
		console.log('Received plain object:', data);
		return data.count * 2;
	}

	function increment() {
		counter.count++;
	}

	function callExternal() {
		const result = externalLibraryFunction($state.snapshot(counter));
		console.log('Result:', result);
	}
</script>

<button onclick={increment}>Increment ({counter.count})</button>
<button onclick={callExternal}>Send to External Function</button>
