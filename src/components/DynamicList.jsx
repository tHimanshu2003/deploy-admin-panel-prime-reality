import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";

const DynamicList = ({ title, items, onChange, fields }) => {
  const addItem = () => {
    const newItem = fields.reduce((acc, field) => {
      acc[field.key] = "";
      return acc;
    }, {});
    onChange([...items, newItem]);
  };

  const removeItem = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index, key, value) => {
    const updated = items.map((item, i) =>
      i === index ? { ...item, [key]: value } : item,
    );
    onChange(updated);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
          {title}
        </h3>
        <Button variant="secondary" onClick={addItem}>
          + Add
        </Button>
      </div>
      {items.length === 0 ? (
        <p className="py-4 text-center text-sm text-slate-500">
          No items added yet. Click &quot;Add&quot; to create one.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-slate-50 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Item {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-xs font-semibold uppercase tracking-wider text-rose-600 transition hover:text-rose-800"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                {fields.map((field) => (
                  <Input
                    key={field.key}
                    label={field.label}
                    value={item[field.key] || ""}
                    onChange={(e) =>
                      updateItem(index, field.key, e.target.value)
                    }
                    placeholder={field.placeholder}
                    multiline={field.multiline}
                    rows={field.rows}
                    required
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DynamicList;
