import { useState } from "react";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import DynamicList from "../components/DynamicList.jsx";
import Modal from "../components/Modal.jsx";
import LoadingSpinner from "../components/LoadingSpinner.jsx";
import ErrorFallback from "../components/ErrorFallback.jsx";
import useContent from "../hooks/useContent.js";
import { validateContentUpdate } from "../utils/validators.js";
import { useToast } from "../context/ToastContext.jsx";

const sections = [
  { id: "hero", label: "Hero Section" },
  { id: "overview", label: "Project Overview" },
  { id: "connectivity", label: "Connectivity" },
  { id: "amenities", label: "Amenities" },
  { id: "about", label: "About Us" },
  { id: "updates", label: "Construction Updates" },
  { id: "faqs", label: "FAQs" },
];

const Dashboard = () => {
  const { content, loading, error, reload, saveContent } = useContent();
  const { showToast } = useToast();
  const [activeSection, setActiveSection] = useState("hero");
  const [form, setForm] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [saving, setSaving] = useState(false);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorFallback message={error} onRetry={reload} />;

  if (!hasChanges && content && Object.keys(form).length === 0) {
    setForm({
      heroText: content.heroText || "",
      projectOverview: content.projectOverview || "",
      connectivity: content.connectivity || "",
      amenities: content.amenities || [],
      aboutUs: content.aboutUs || "",
      constructionUpdates: content.constructionUpdates || "",
      faqs: content.faqs || [],
    });
  }

  const handleInputChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const handleSave = async () => {
    const { isValid, errors } = validateContentUpdate(form);

    if (!isValid) {
      showToast(errors.join("; "), "error");
      setShowConfirmModal(false);
      return;
    }

    setSaving(true);

    try {
      await saveContent(form);
      setHasChanges(false);
      setShowConfirmModal(false);
      showToast("Content saved successfully", "success");
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to save content";
      showToast(message, "error");
    } finally {
      setSaving(false);
    }
  };

  const openConfirmModal = () => {
    const { isValid, errors } = validateContentUpdate(form);

    if (!isValid) {
      showToast(errors.join("; "), "error");
      return;
    }

    setShowConfirmModal(true);
  };

  const amenityFields = [
    {
      key: "title",
      label: "Title",
      placeholder: "e.g., Swimming Pool",
      multiline: false,
    },
    {
      key: "description",
      label: "Description",
      placeholder: "Provide details...",
      multiline: true,
      rows: 3,
    },
  ];

  const faqFields = [
    {
      key: "question",
      label: "Question",
      placeholder: "What is the project timeline?",
      multiline: false,
    },
    {
      key: "answer",
      label: "Answer",
      placeholder: "Provide a detailed answer...",
      multiline: true,
      rows: 3,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-slate-900">
            Content Management
          </h1>
          <Button
            onClick={openConfirmModal}
            disabled={!hasChanges || saving}
            loading={saving}
            variant="primary"
          >
            Save Changes
          </Button>
        </div>
      </div>

      <div className="flex flex-1">
        <aside className="sticky top-[73px] h-[calc(100vh-73px)] w-64 border-r border-slate-200 bg-white">
          <nav className="space-y-1 p-4">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`w-full rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition ${
                  activeSection === section.id
                    ? "bg-indigo-100 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-8">
          <div className="mx-auto max-w-3xl">
            {activeSection === "hero" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Hero Section
                </h2>
                <Input
                  label="Hero Text"
                  value={form.heroText || ""}
                  onChange={(e) =>
                    handleInputChange("heroText", e.target.value)
                  }
                  placeholder="Enter main headline text"
                  required
                />
              </div>
            )}

            {activeSection === "overview" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Project Overview
                </h2>
                <Input
                  label="Overview Text"
                  value={form.projectOverview || ""}
                  onChange={(e) =>
                    handleInputChange("projectOverview", e.target.value)
                  }
                  placeholder="Enter project description"
                  multiline
                  rows={6}
                  required
                />
              </div>
            )}

            {activeSection === "connectivity" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Connectivity
                </h2>
                <Input
                  label="Connectivity Text"
                  value={form.connectivity || ""}
                  onChange={(e) =>
                    handleInputChange("connectivity", e.target.value)
                  }
                  placeholder="Describe location and connectivity"
                  multiline
                  rows={6}
                  required
                />
              </div>
            )}

            {activeSection === "amenities" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Amenities</h2>
                <DynamicList
                  title="Amenity List"
                  items={form.amenities || []}
                  onChange={(items) => handleInputChange("amenities", items)}
                  fields={amenityFields}
                />
              </div>
            )}

            {activeSection === "about" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">About Us</h2>
                <Input
                  label="About Us Text"
                  value={form.aboutUs || ""}
                  onChange={(e) => handleInputChange("aboutUs", e.target.value)}
                  placeholder="Describe your company"
                  multiline
                  rows={6}
                  required
                />
              </div>
            )}

            {activeSection === "updates" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Construction Updates
                </h2>
                <Input
                  label="Update Text"
                  value={form.constructionUpdates || ""}
                  onChange={(e) =>
                    handleInputChange("constructionUpdates", e.target.value)
                  }
                  placeholder="Enter latest construction updates"
                  multiline
                  rows={6}
                  required
                />
              </div>
            )}

            {activeSection === "faqs" && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">FAQs</h2>
                <DynamicList
                  title="FAQ List"
                  items={form.faqs || []}
                  onChange={(items) => handleInputChange("faqs", items)}
                  fields={faqFields}
                />
              </div>
            )}
          </div>
        </main>
      </div>

      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Changes"
        onConfirm={handleSave}
        confirmText="Save"
        confirmLoading={saving}
      >
        <p>
          Are you sure you want to save these changes? This will update the
          content visible to all users.
        </p>
      </Modal>
    </div>
  );
};

export default Dashboard;
