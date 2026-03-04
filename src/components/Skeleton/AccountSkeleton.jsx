export default function AccountSkeleton() {
  return (
    <section className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-8 xl:flex-row">
          <aside className="w-full xl:w-1/4">
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
              {/* User Profile Section Skeleton */}
              <div className="border-b border-gray-100 p-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="flex size-10 animate-pulse items-center justify-center rounded-full bg-gray-300"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-20 animate-pulse rounded bg-gray-300"></div>
                    <div className="h-3 w-32 animate-pulse rounded bg-gray-300"></div>
                  </div>
                </div>
              </div>

              {/* Navigation Menu Skeleton */}
              <nav className="p-2">
                <ul className="space-y-1">
                  {/* Dashboard */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-16 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Orders */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-12 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Wishlist */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-14 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Address */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-14 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Payment Methods */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-24 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Account Info */}
                  <li>
                    <div className="flex items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-20 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>

                  {/* Logout Button Skeleton */}
                  <li className="mt-2 border-t border-gray-100 pt-2">
                    <div className="flex w-full items-center gap-3 rounded-lg px-4 py-3">
                      <div className="h-5 w-5 animate-pulse rounded bg-gray-300"></div>
                      <div className="h-4 w-12 animate-pulse rounded bg-gray-300"></div>
                    </div>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content Area Skeleton */}
          <div className="w-full xl:w-3/4">
            <div className="overflow-hidden rounded-md bg-white p-6 shadow-sm">
              {/* Content Skeleton - Generic placeholder for outlet content */}
              <div className="space-y-4">
                <div className="h-6 w-48 animate-pulse rounded bg-gray-300"></div>
                <div className="space-y-3">
                  <div className="h-4 w-full animate-pulse rounded bg-gray-300"></div>
                  <div className="h-4 w-3/4 animate-pulse rounded bg-gray-300"></div>
                  <div className="h-4 w-5/6 animate-pulse rounded bg-gray-300"></div>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="h-32 animate-pulse rounded bg-gray-300"></div>
                  <div className="h-32 animate-pulse rounded bg-gray-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
