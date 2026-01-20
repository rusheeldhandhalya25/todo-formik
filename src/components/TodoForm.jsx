import { useFormik } from "formik";

function TodoForm({ onAddTask }) {
  const formik = useFormik({
    initialValues: {
      task: "",
    },

    validate: (values) => {
      const errors = {};

      if (!values.task) {
        errors.task = "Please enter a task";
      } else if (!values.task.trim()) {
        errors.task = "Task cannot be empty";
      } else if (values.task.trim().length < 3) {
        errors.task = "Minimum 3 characters required";
      }

      return errors;
    },

    onSubmit: (values, helpers) => {
      onAddTask(values.task.trim());
      helpers.resetForm();
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="mb-4">
      <input
        name="task"
        placeholder="What do you need to do?"
        value={formik.values.task}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="
          w-full px-3 py-2 rounded
          bg-gray-800 text-white
          outline-none
          focus:ring-2 focus:ring-blue-500
        "
      />

      {formik.touched.task && formik.errors.task && (
        <p className="text-red-400 text-sm mt-1">
          {formik.errors.task}
        </p>
      )}

      <button
        type="submit"
        className="
          mt-3 w-full
          bg-blue-600 hover:bg-blue-500
          py-2 rounded font-medium
        "
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
