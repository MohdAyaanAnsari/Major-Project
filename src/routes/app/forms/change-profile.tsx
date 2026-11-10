import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  User,
  Camera,
  ArrowLeft,
  ShieldCheck,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { getProfile, updateProfile, changePassword } from "@/api/profile";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export const Route = createFileRoute("/app/forms/change-profile")({
  component: ChangeProfile,
});

function ChangeProfile() {
  const canRender = useAuthGuard();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
  });

  const [originalForm, setOriginalForm] = useState({
    username: "",
    phone: "",
    email: "",
    profile_photo: "",
  });

  const [photo, setPhoto] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [currentError, setCurrentError] = useState("");
  const [matchError, setMatchError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  useLayoutEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        const profilePhoto = data.user.profile_photo?.startsWith("http")
          ? data.user.profile_photo
          : `/api/${data.user.profile_photo || ""}`;

        setForm({
          username: data.user.username,
          phone: data.user.phone,
          email: data.user.email,
          password: "",
        });

        setOriginalForm({
          username: data.user.username,
          phone: data.user.phone,
          email: data.user.email,
          profile_photo: profilePhoto,
        });

        setPhoto(profilePhoto);
      } catch (err) {
        console.error("Error loading profile:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhoto(URL.createObjectURL(file));
    setPhotoFile(file);
  };

  const isChanged =
    form.username !== originalForm.username ||
    form.phone !== originalForm.phone ||
    form.password !== "" ||
    photoFile !== null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isChanged || updating) return;

    try {
      setUpdating(true);
      const fd = new FormData();
      fd.append("username", form.username);
      fd.append("phone", form.phone);
      if (photoFile) fd.append("profile_photo", photoFile);

      await updateProfile(fd);
      openSuccessPopup("Profile updated successfully.");
    } catch (err) {
      console.error("Error updating profile:", err);
    } finally {
      setUpdating(false);
    }
  };

  const openSuccessPopup = (message: string) => {
    setSuccessMessage(message);
    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
      navigate({ to: "/app/profile" });
    }, 5000);
  };

  const handleChangePassword = async () => {
    setCurrentError("");
    setMatchError("");

    if (passwords.new !== passwords.confirm) {
      setMatchError("New password and confirm password do not match.");
      return;
    }

    try {
      setChangingPassword(true);

      await changePassword({
        old_password: passwords.current,
        new_password: passwords.new,
      });

      setShowPasswordModal(false);
      setPasswords({ current: "", new: "", confirm: "" });
      openSuccessPopup("Password updated successfully.");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message || "Current password is incorrect.";
      setCurrentError(msg);
    } finally {
      setChangingPassword(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Change Profile | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // if (!canRender) return null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1F1B0F] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-[#C084FC]" />
        <p className="text-[10px] font-black tracking-[0.3em] text-gray-500">
          Syncing Profile Data
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white relative overflow-hidden font-sans">

      {/* Header */}
      <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="w-full mx-auto flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="ml-4 text-left">
            <h1 className="text-md md:text-lg font-black tracking-tight leading-none ">
              Profile Settings
            </h1>
            <p className="text-[9px] text-[#C084FC] font-bold  tracking-[0.2em] mt-1">
              Account Customization
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="hidden md:block text-[10px] font-black text-green-400 ">
              Verified
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto py-10 mb-15 px-4 md:px-6 relative z-10">
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 space-y-8 backdrop-blur-sm"
        >
          {/* Avatar Upload Section */}
          <div className="flex flex-col items-center">
            <div className="relative group">
              <div className="h-32 w-32 rounded-full border-4 border-[#4B3774]/20 transition-all overflow-hidden p-1 shadow-2xl">
                <div className="h-full w-full rounded-full overflow-hidden flex items-center justify-center">
                  {photo ? (
                    <img
                      src={photo}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-16 w-16 text-white/50" />
                  )}
                </div>
              </div>
              <label className="absolute bottom-1 right-1 bg-[#4B3774] hover:bg-white/50 p-2.5 rounded-full cursor-pointer shadow-lg transition-transform active:scale-90">
                <Camera className="w-4 h-4 text-white" />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImage}
                />
              </label>
            </div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-4">
              Change Profile Image
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Step 1: Identity */}
            <div className="space-y-4 col-span-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                Personal Details
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <input
                    value={form.username}
                    onChange={(e) =>
                      setForm({ ...form, username: e.target.value })
                    }
                    placeholder="Username"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 font-bold outline-none focus:border-[#A855F7] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <input
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="Phone Number"
                    className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 font-bold outline-none focus:border-[#A855F7] transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Restricted */}
            <div className="space-y-2 col-span-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                Primary Email (Read-only)
              </label>
              <input
                value={form.email}
                disabled
                className="w-full bg-white/5 border border-white/5 rounded-2xl px-5 py-4 font-bold opacity-40 cursor-not-allowed"
              />
            </div>

            {/* Step 3: Security */}
            <div className="space-y-2 col-span-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">
                Security
              </label>
              <button
                type="button"
                onClick={() => setShowPasswordModal(true)}
                className="w-full bg-white/5 cursor-pointer border border-white/10 rounded-2xl px-5 py-4 font-black uppercase tracking-widest text-[10px] hover:border-[#A855F7] transition-all"
              >
                Change Password & Security
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 space-y-4">
            <button
              type="submit"
              disabled={!isChanged || updating}
              className={`w-full py-5 cursor-pointer rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all flex justify-center items-center gap-2 shadow-2xl ${
                isChanged
                  ? "bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] hover:brightness-110 active:scale-[0.98]"
                  : "bg-white/5 border border-white/5 text-gray-600 cursor-not-allowed"
              }`}
            >
              {updating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Authorize Profile Update"
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate({ to: "/app/profile" })}
              className="w-full py-2 text-[10px] font-black text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
            >
              Discard Changes
            </button>
          </div>
        </form>
      </main>
      {showPasswordModal && (
        <div className="fixed px-4 inset-0 bg-[#3A2A5E] mt-20 backdrop-blur-sm flex items-center justify-center z-[10]">
          <div className="bg-white/10 border border-white/10 rounded-3xl p-8 w-full max-w-md space-y-5 shadow-2xl">
            <h2 className="text-lg font-black uppercase tracking-wider text-center">
              Change Password
            </h2>

            <div className="space-y-4">
              {/* Current Password */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  Current Password
                </label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    placeholder="Enter current password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords({ ...passwords, current: e.target.value })
                    }
                    className={`w-full bg-[#4B3774]/30 border rounded-xl px-4 py-3 pr-12 font-bold outline-none transition-all ${
                      currentError
                        ? "border-red-500"
                        : "border-white/10 focus:border-[#A855F7]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrent(!showCurrent)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {currentError && (
                  <p className="text-[10px] text-red-400 font-bold mt-1">
                    {currentError}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    placeholder="Enter new password"
                    value={passwords.new}
                    onChange={(e) =>
                      setPasswords({ ...passwords, new: e.target.value })
                    }
                    className={`w-full bg-[#4B3774]/30 border rounded-xl px-4 py-3 pr-12 font-bold outline-none transition-all ${
                      matchError
                        ? "border-red-500"
                        : "border-white/10 focus:border-[#A855F7]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew(!showNew)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {matchError && (
                  <p className="text-[10px] text-red-400 font-bold mt-1">
                    {matchError}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  Confirm New Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter new password"
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords({ ...passwords, confirm: e.target.value })
                    }
                    className={`w-full bg-[#4B3774]/30 border rounded-xl px-4 py-3 pr-12 font-bold outline-none transition-all ${
                      matchError
                        ? "border-red-500"
                        : "border-white/10 focus:border-[#A855F7]"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-3">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="flex-1 cursor-pointer py-3 text-[10px] font-black uppercase tracking-widest bg-gray-500 rounded-xl text-gray-400 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleChangePassword}
                disabled={changingPassword}
                className="flex-1 cursor-pointer bg-gradient-to-r from-[#542B7E] to-[#5B199E] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg flex items-center justify-center gap-2"
              >
                {changingPassword ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Update Password"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      {showSuccess && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-[200]">
          <div className="bg-[#3A2A5E] border border-green-500/30 rounded-3xl p-8 w-full max-w-sm text-center space-y-4 shadow-2xl">
            <div className="mx-auto w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-green-400" />
            </div>

            <h3 className="text-lg font-black uppercase tracking-wider text-green-400">
              Success
            </h3>

            <p className="text-[12px] font-bold text-gray-300">
              {successMessage}
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);
                navigate({ to: "/app/profile" });
              }}
              className="mt-3 cursor-pointer w-full py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-[10px] font-black uppercase tracking-widest"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
