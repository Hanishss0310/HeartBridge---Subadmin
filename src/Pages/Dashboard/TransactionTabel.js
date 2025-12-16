import React from 'react'

function TransactionTabel() {
  return (
    <div>
      

      
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg bg-gray-900 mb-[100px] border-gray-300">
      <table className="w-[68rem] text-sm text-left text-gray-300">
        <thead className="text-xs uppercase bg-gray-800 text-gray-400">
          <tr>
            <th scope="col" className="p-4">
              <div className="flex items-center">
                <input
                  id="checkbox-all"
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="checkbox-all" className="sr-only">
                  checkbox
                </label>
              </div>
            </th>
            <th scope="col" className="px-6 py-3">Transaction ID</th>
            <th scope="col" className="px-6 py-3">User Name</th>
            <th scope="col" className="px-6 py-3">Amount</th>
            <th scope="col" className="px-6 py-3">Status</th>
            <th scope="col" className="px-6 py-3">Date</th>
            <th scope="col" className="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-gray-900 border-b border-gray-700 hover:bg-gray-800">
            <td className="w-4 p-4">
              <div className="flex items-center">
                <input
                  id="checkbox-1"
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="checkbox-1" className="sr-only">
                  checkbox
                </label>
              </div>
            </td>
            <th
              scope="row"
              className="px-6 py-4 font-medium text-white whitespace-nowrap"
            >
              TXN001234
            </th>
            <td className="px-6 py-4">John Doe</td>
            <td className="px-6 py-4">₹500</td>
            <td className="px-6 py-4">
              <span className="px-2 py-1 text-xs font-semibold text-green-400 bg-green-900 rounded">
                Success
              </span>
            </td>
            <td className="px-6 py-4">18-Apr-2025</td>
            <td className="px-6 py-4">
              <a
                href="#"
                className="font-medium text-blue-500 hover:underline"
              >
                View
              </a>
            </td>
          </tr>

          {/* More transactions */}
          <tr className="bg-gray-900 border-b border-gray-700 hover:bg-gray-800">
            <td className="w-4 p-4">
              <div className="flex items-center">
                <input
                  id="checkbox-2"
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="checkbox-2" className="sr-only">
                  checkbox
                </label>
              </div>
            </td>
            <th
              scope="row"
              className="px-6 py-4 font-medium text-white whitespace-nowrap"
            >
              TXN001235
            </th>
            <td className="px-6 py-4">Jane Smith</td>
            <td className="px-6 py-4">₹1200</td>
            <td className="px-6 py-4">
              <span className="px-2 py-1 text-xs font-semibold text-yellow-400 bg-yellow-900 rounded">
                Pending
              </span>
            </td>
            <td className="px-6 py-4">19-Apr-2025</td>
            <td className="px-6 py-4">
              <a
                href="#"
                className="font-medium text-blue-500 hover:underline"
              >
                View
              </a>
            </td>
          </tr>

          <tr className="bg-gray-900 hover:bg-gray-800">
            <td className="w-4 p-4">
              <div className="flex items-center">
                <input
                  id="checkbox-3"
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="checkbox-3" className="sr-only">
                  checkbox
                </label>
              </div>
            </td>
            <th
              scope="row"
              className="px-6 py-4 font-medium text-white whitespace-nowrap"
            >
              TXN001236
            </th>
            <td className="px-6 py-4">Alice Johnson</td>
            <td className="px-6 py-4">₹799</td>
            <td className="px-6 py-4">
              <span className="px-2 py-1 text-xs font-semibold text-red-400 bg-red-900 rounded">
                Failed
              </span>
            </td>
            <td className="px-6 py-4">20-Apr-2025</td>
            <td className="px-6 py-4">
              <a
                href="#"
                className="font-medium text-blue-500 hover:underline"
              >
                View
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>



    </div>
  )
}

export default TransactionTabel
