import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageMetaTags from "../PageMetaTags/PageMetaTags";
import { faUser } from "@fortawesome/free-regular-svg-icons";

export default function AccountInfo() {
  return (
    <>
      <PageMetaTags title="FreshCart | Account Information" />

      <div className="rounded-xl bg-white md:p-4">
        {/* Header with Avatar */}
        <div className="mb-10 flex items-center gap-6">
          <div className="bg-primary-100 ring-primary-50 flex size-12 items-center justify-center rounded-full shadow-sm ring-4">
            <FontAwesomeIcon
              className="text-primary-600 text-xl"
              icon={faUser}
            />
          </div>
          <div>
            <h1 className="mb-1 text-xl font-bold text-gray-900">
              Account Information
            </h1>
          </div>
        </div>

        {/* User Information */}
        <div className="grid grid-cols-1 gap-8">
          {/* Personal Details */}
          <div className="space-y-6">
            <div className="space-y-6">
              <div className="">
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium text-gray-500"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  defaultValue="John Doe"
                  className="form-control w-full"
                  disabled={true}
                />
              </div>

              <div className="">
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-500"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  defaultValue="john.doe@example.com"
                  className="form-control w-full"
                  disabled={true}
                />
              </div>

              <div className="">
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-gray-500"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  defaultValue="+20 101 234 5678"
                  className="form-control w-full"
                  disabled={true}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 flex flex-wrap gap-4 border-t border-gray-200 pt-6">
          <button className="border-primary-500 text-primary-600 hover:bg-primary-50 focus:ring-primary-500 inline-flex items-center rounded-md border bg-white px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-offset-2 focus:outline-none">
            Edit Profile
          </button>
          <button className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 focus:outline-none">
            Change Password
          </button>
        </div>
      </div>
    </>
  );
}
