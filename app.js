
// Short helper to make React.createElement easier to write.
const h = React.createElement;

function TaskCard(props) {
    return h(
        "div",
        { className: "task-card" },
        h("h3", null, props.task.title),
        h("p", null, props.task.description),

        h("button", {
            onClick: () => props.onEdit(props.task.id)
        }, "Edit"),

        h("button", {
            onClick: () => props.onDelete(props.task.id)
        }, "Delete"),

        h(
            "select",
            {
                value: props.task.status,
                onChange: (event) =>
                    props.onMove(props.task.id, event.target.value)
            },
            h("option", { value: "todo" }, "To Do"),
            h("option", { value: "progress" }, "In Progress"),
            h("option", { value: "done" }, "Done")
        )
    );
}

function TaskColumn(props) {
    const columnTasks = props.tasks.filter(
        task => task.status === props.status
    );

    return h(
        "div",
        { className: "task-column" },
        h("h2", null, props.title),
        h("p", null, "Number of tasks: " + columnTasks.length),

        columnTasks.map(task =>
            h(TaskCard, {
                key: task.id,
                task: task,
                onEdit: props.onEdit,
                onDelete: props.onDelete,
                onMove: props.onMove
            })
        )
    );
}

function App() {

    // Load saved tasks from localStorage.
    const [tasks, setTasks] = React.useState(() => {
        const savedTasks = localStorage.getItem("tasks");

        if (savedTasks) {
            try {
                return JSON.parse(savedTasks);
            } catch (error) {
                console.error("Could not read saved tasks:", error);
            }
        }

        return [];
    });

    // Store input values.
    const [title, setTitle] = React.useState("");
    const [description, setDescription] = React.useState("");

    // Save tasks whenever they change.
    React.useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    // Add a task.
    function handleAddTask() {
        if (title.trim() === "") {
            alert("Please enter a task title.");
            return;
        }

        const newTask = {
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
            status: "todo"
        };

        setTasks(previousTasks => [...previousTasks, newTask]);
        setTitle("");
        setDescription("");
    }

    // Edit a task.
    function handleEditTask(id) {
        const currentTask = tasks.find(task => task.id === id);

        if (!currentTask) return;

        const newTitle = window.prompt(
            "Enter the new task title:",
            currentTask.title
        );

        if (newTitle !== null && newTitle.trim() !== "") {
            setTasks(previousTasks =>
                previousTasks.map(task =>
                    task.id === id
                        ? { ...task, title: newTitle.trim() }
                        : task
                )
            );
        }
    }

    // Delete a task.
    function handleDeleteTask(id) {
        if (window.confirm("Are you sure you want to delete this task?")) {
            setTasks(previousTasks =>
                previousTasks.filter(task => task.id !== id)
            );
        }
    }

    // Move a task to another column.
    function handleMoveTask(id, newStatus) {
        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === id
                    ? { ...task, status: newStatus }
                    : task
            )
        );
    }

    return h(
        "div",
        null,

        h("h1", null, "My Personal To-Do List"),

        h("p", null, "Total tasks: " + tasks.length),

        h(
            "div",
            { className: "task-form" },

            h("input", {
                type: "text",
                placeholder: "Enter task title",
                value: title,
                onChange: event => setTitle(event.target.value)
            }),

            h("input", {
                type: "text",
                placeholder: "Enter description (optional)",
                value: description,
                onChange: event => setDescription(event.target.value)
            }),

            h("button", {
                onClick: handleAddTask
            }, "Add Task")
        ),

        h(
            "div",
            { className: "task-board" },

            h(TaskColumn, {
                title: "To Do",
                status: "todo",
                tasks: tasks,
                onEdit: handleEditTask,
                onDelete: handleDeleteTask,
                onMove: handleMoveTask
            }),

            h(TaskColumn, {
                title: "In Progress",
                status: "progress",
                tasks: tasks,
                onEdit: handleEditTask,
                onDelete: handleDeleteTask,
                onMove: handleMoveTask
            }),

            h(TaskColumn, {
                title: "Done",
                status: "done",
                tasks: tasks,
                onEdit: handleEditTask,
                onDelete: handleDeleteTask,
                onMove: handleMoveTask
            }),

            h(
                "footer",
                { className: "page-footer" },
                "Created by: Joshua, Kanan and Kwame."
            )
        )
    );
}

// Render the application.
const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(h(App, null));
