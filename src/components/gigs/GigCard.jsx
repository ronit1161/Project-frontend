import Link from 'next/link';

export default function GigCard({ gig }) {
  return (
    <Link href={`/gigs/${gig.id}`} className="group flex flex-col bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="aspect-w-16 aspect-h-9 w-full overflow-hidden bg-gray-200">
        <img
          src={gig.thumbnail}
          alt={gig.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0"></div>
          <span className="text-sm font-medium text-gray-700">{gig.freelancerName}</span>
        </div>
        <h3 className="text-gray-900 group-hover:text-blue-600 font-medium text-base line-clamp-2 mb-2">
          {gig.title}
        </h3>
        <div className="flex items-center space-x-1 mt-auto">
          <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
          <span className="text-sm font-bold text-gray-700">{gig.rating}</span>
          <span className="text-sm text-gray-500">({gig.reviews})</span>
        </div>
      </div>
      <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-between items-center">
        <span className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Starting at</span>
        <span className="text-lg font-bold text-gray-900">{gig.price} <span className="text-sm font-normal text-gray-500">Coins</span></span>
      </div>
    </Link>
  );
}
