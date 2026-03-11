<script lang="ts">
	interface State {
		counter: number;
		todos: { id: number; text: string; completed: boolean }[];
	}

	interface History {
		past: State[];
		future: State[];
	}

	let history = $state<History>({
		past: [],
		future: []
	});

	let state = $state<State>({
		counter: 0,
		todos: []
	});

	let newTodoText = $state('');

	function saveToHistory() {
		history.past = [...history.past, $state.snapshot(state)];
		history.future = [];
	}

	function increment() {
		saveToHistory();
		state.counter++;
	}

	function decrement() {
		saveToHistory();
		state.counter--;
	}

	function addTodo() {
		if (!newTodoText.trim()) return;
		saveToHistory();
		state.todos = [...state.todos, { id: Date.now(), text: newTodoText.trim(), completed: false }];
		newTodoText = '';
	}

	function toggleTodo(id: number) {
		saveToHistory();
		state.todos = state.todos.map((todo) =>
			todo.id === id ? { ...todo, completed: !todo.completed } : todo
		);
	}

	function deleteTodo(id: number) {
		saveToHistory();
		state.todos = state.todos.filter((todo) => todo.id !== id);
	}

	function undo() {
		if (history.past.length === 0) return;
		const previous = history.past[history.past.length - 1];
		history.past = history.past.slice(0, -1);
		history.future = [$state.snapshot(state), ...history.future];
		state.counter = previous.counter;
		state.todos = previous.todos;
	}

	function redo() {
		if (history.future.length === 0) return;
		const next = history.future[0];
		history.future = history.future.slice(1);
		history.past = [...history.past, $state.snapshot(state)];
		state.counter = next.counter;
		state.todos = next.todos;
	}

	function canUndo() {
		return history.past.length > 0;
	}

	function canRedo() {
		return history.future.length > 0;
	}
</script>

<div class="container">
	<h1>Undo/Redo State Manager</h1>

	<div class="controls">
		<button onclick={undo} disabled={!canUndo()}>Undo</button>
		<button onclick={redo} disabled={!canRedo()}>Redo</button>
		<span class="history-info">
			History: {history.past.length} | Future: {history.future.length}
		</span>
	</div>

	<section class="counter-section">
		<h2>Counter: {state.counter}</h2>
		<div class="button-group">
			<button onclick={decrement}>-1</button>
			<button onclick={increment}>+1</button>
		</div>
	</section>

	<section class="todos-section">
		<h2>Todos</h2>
		<div class="add-todo">
			<input
				type="text"
				bind:value={newTodoText}
				placeholder="Add a new todo..."
				onkeydown={(e) => e.key === 'Enter' && addTodo()}
			/>
			<button onclick={addTodo}>Add</button>
		</div>
		<ul>
			{#each state.todos as todo (todo.id)}
				<li class:completed={todo.completed}>
					<span onclick={() => toggleTodo(todo.id)}>{todo.text}</span>
					<button onclick={() => deleteTodo(todo.id)} class="delete">Delete</button>
				</li>
			{/each}
		</ul>
	</section>
</div>

<style>
	.container {
		max-width: 500px;
		margin: 2rem auto;
		padding: 1.5rem;
		font-family: system-ui, sans-serif;
	}

	h1 {
		text-align: center;
		color: #333;
	}

	.controls {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		padding: 1rem;
		background: #f5f5f5;
		border-radius: 8px;
	}

	.controls button {
		padding: 0.5rem 1rem;
		border: none;
		border-radius: 4px;
		background: #0066cc;
		color: white;
		cursor: pointer;
	}

	.controls button:disabled {
		background: #ccc;
		cursor: not-allowed;
	}

	.history-info {
		margin-left: auto;
		align-self: center;
		font-size: 0.875rem;
		color: #666;
	}

	section {
		margin-bottom: 1.5rem;
		padding: 1rem;
		border: 1px solid #ddd;
		border-radius: 8px;
	}

	h2 {
		margin-top: 0;
		color: #444;
	}

	.button-group {
		display: flex;
		gap: 0.5rem;
	}

	button {
		padding: 0.5rem 1rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		background: white;
		cursor: pointer;
	}

	button:hover:not(:disabled) {
		background: #f0f0f0;
	}

	.add-todo {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1rem;
	}

	.add-todo input {
		flex: 1;
		padding: 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.5rem;
		border-bottom: 1px solid #eee;
	}

	li:last-child {
		border-bottom: none;
	}

	li.completed span {
		text-decoration: line-through;
		color: #999;
	}

	li span {
		cursor: pointer;
		flex: 1;
	}

	li span:hover {
		color: #0066cc;
	}

	.delete {
		background: #ff4444;
		color: white;
		border: none;
		padding: 0.25rem 0.5rem;
		font-size: 0.75rem;
	}

	.delete:hover {
		background: #cc0000;
	}
</style>
