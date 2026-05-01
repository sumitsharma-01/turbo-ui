import React, { useState, useMemo, useEffect, useRef } from 'react';
import { changelogData } from './changelog-data.js';

// Function to format date and time together
const formatDateTime = (dateString, timeString) => {
  if (!dateString || !timeString) return '';

  // Parse the time string to handle HH:MM format
  let hour = 0, minute = 0;
  if (timeString && timeString !== '00:00') {
    const timeParts = timeString.split(':');
    if (timeParts.length >= 2) {
      hour = parseInt(timeParts[0], 10) || 0;
      minute = parseInt(timeParts[1], 10) || 0;
    }
  }

  // Create date in IST timezone using the parsed components
  const date = new Date(`${dateString}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00+05:30`);
  const now = new Date();
  
  // Convert both dates to IST for comparison
  const dateIST = new Date(date.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const nowIST = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  
  // Calculate difference based on calendar days in IST
  const startOfToday = new Date(nowIST.getFullYear(), nowIST.getMonth(), nowIST.getDate());
  const startOfDate = new Date(dateIST.getFullYear(), dateIST.getMonth(), dateIST.getDate());
  const diffDays = Math.floor((startOfToday - startOfDate) / (1000 * 60 * 60 * 24));

  // Format time in IST
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata'
  });

  // If it's today
  if (diffDays === 0) {
    return `Today at ${timeStr}`;
  }

  // If it's yesterday
  if (diffDays === 1) {
    return `Yesterday at ${timeStr}`;
  }

  // If it's within the last week
  if (diffDays <= 7) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
    const dayName = dayNames[dateIST.getDay()];
    const dateStr = dateIST.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
    return `${dayName}, ${dateStr} at ${timeStr}`;
  }

  // For older dates
  const dateStr = dateIST.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
  return `${dateStr} at ${timeStr}`;
};

// Function to format only date (without time)
const formatDateOnly = dateString => {
  if (!dateString) return '';

  // Create date in IST timezone (assuming the dateString is in YYYY-MM-DD format)
  const date = new Date(`${dateString}T00:00:00+05:30`);
  const now = new Date();
  
  // Convert both dates to IST for comparison
  const dateIST = new Date(date.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  const nowIST = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Kolkata"}));
  
  // Calculate difference based on calendar days in IST
  const startOfToday = new Date(nowIST.getFullYear(), nowIST.getMonth(), nowIST.getDate());
  const startOfDate = new Date(dateIST.getFullYear(), dateIST.getMonth(), dateIST.getDate());
  const diffDays = Math.floor((startOfToday - startOfDate) / (1000 * 60 * 60 * 24));

  // If it's today
  if (diffDays === 0) {
    return 'Today';
  }

  // If it's yesterday
  if (diffDays === 1) {
    return 'Yesterday';
  }

  // If it's within the last week
  if (diffDays <= 7) {
    const dayNames = ['Sun', 'Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat'];
    const dayName = dayNames[dateIST.getDay()];
    const dateStr = dateIST.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
    return `${dayName}, ${dateStr}`;
  }

  // If it's within the last month
  if (diffDays <= 30) {
    return dateIST.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
  }

  // If it's within the last year
  if (diffDays <= 365) {
    return dateIST.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Kolkata'
    });
  }

  // For older dates, show the full date
  return dateIST.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'Asia/Kolkata'
  });
};

// Function to extract clean version from tag
const extractVersionFromTag = (tag, packageName) => {
  // Handle both old format (button@version) and new format (@cspl/button@version)
  const oldFormatPattern = packageName.replace('@cspl/', '') + '@';
  const newFormatPattern = packageName + '@';

  if (tag.includes(newFormatPattern)) {
    return tag.replace(newFormatPattern, '').replace(/^v/, '');
  } else if (tag.includes(oldFormatPattern)) {
    return tag.replace(oldFormatPattern, '').replace(/^v/, '');
  } else {
    return tag.replace(/^v/, '');
  }
};

// Function to clean up version strings (remove HTML tags and extra formatting)
const cleanVersionString = version => {
  if (!version) return '';
  return version
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&[^;]+;/g, '') // Remove HTML entities
    .trim(); // Remove extra whitespace
};

const PaginatedChangelog = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState('all');
  const [packageFilterOpen, setPackageFilterOpen] = useState(false);
  const [packageFilterSearch, setPackageFilterSearch] = useState('');
  const itemsPerPage = 5;
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setPackageFilterOpen(false);
        setPackageFilterSearch('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const filteredData = useMemo(() => {
    return data.filter(pkg => {
      const matchesPackage =
        selectedPackage === 'all' || pkg.name === selectedPackage;
      return matchesPackage;
    });
  }, [data, selectedPackage]);

  const totalItems = filteredData.reduce(
    (sum, pkg) => sum + pkg.changelog.length,
    0
  );
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const allEntries = filteredData.flatMap(pkg =>
    pkg.changelog.map(entry => ({
      ...entry,
      packageName: pkg.name,
      packageType: pkg.type,
    }))
  );

  const paginatedEntries = allEntries.slice(startIndex, endIndex);
  const packageNames = ['all', ...data.map(pkg => pkg.name)];

  const filteredPackageNames = packageNames.filter(name =>
    name.toLowerCase().includes(packageFilterSearch.toLowerCase())
  );

  return (
    <div>
      <div
        style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <div style={{ minWidth: '300px', position: 'relative' }}>
            <label
              style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                color: '#374151',
                marginBottom: '0.5rem',
              }}
            >
              📦 Package Filter
            </label>
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <button
                onClick={() => setPackageFilterOpen(!packageFilterOpen)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  backgroundColor: '#ffffff',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>
                  {selectedPackage === 'all' ? 'All Packages' : selectedPackage}
                </span>
                <span style={{ fontSize: '0.75rem' }}>▼</span>
              </button>

              {packageFilterOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: '#ffffff',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    zIndex: 1000,
                    maxHeight: '300px',
                    minHeight: '150px',
                    overflow: 'auto',
                  }}
                >
                  <input
                    type="text"
                    placeholder="Search packages..."
                    value={packageFilterSearch}
                    onChange={e => setPackageFilterSearch(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: 'none',
                      borderBottom: '1px solid #e5e7eb',
                      fontSize: '0.875rem',
                      outline: 'none',
                    }}
                    onClick={e => e.stopPropagation()}
                  />
                  {filteredPackageNames.map(name => (
                    <button
                      key={name}
                      onClick={() => {
                        setSelectedPackage(name);
                        setPackageFilterOpen(false);
                        setPackageFilterSearch('');
                      }}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: 'none',
                        backgroundColor:
                          selectedPackage === name ? '#f3f4f6' : 'transparent',
                        fontSize: '0.875rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        color: selectedPackage === name ? '#1f2937' : '#374151',
                      }}
                      onMouseEnter={e => {
                        e.target.style.backgroundColor =
                          selectedPackage === name ? '#f3f4f6' : '#f9fafb';
                      }}
                      onMouseLeave={e => {
                        e.target.style.backgroundColor =
                          selectedPackage === name ? '#f3f4f6' : 'transparent';
                      }}
                    >
                      {name === 'all' ? 'All Packages' : name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          Showing {totalItems} changelog entries
          {selectedPackage !== 'all' && ` for ${selectedPackage}`}
        </div>
      </div>

      {paginatedEntries.length === 0 ? (
        <div
          style={{
            padding: '3rem',
            textAlign: 'center',
            backgroundColor: '#f9fafb',
            border: '1px dashed #d1d5db',
            borderRadius: '8px',
            color: '#6b7280',
          }}
        >
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
          <div>No changelog entries found.</div>
          <div style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Try adjusting your search terms or package filter.
          </div>
        </div>
      ) : (
        <div
          style={{
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            overflow: 'hidden',
            marginBottom: '2rem',
          }}
        >
          {paginatedEntries.map((entry, index) => (
            <div
              key={`${entry.packageName}-${entry.version}-${index}`}
              style={{
                padding: '1.5rem',
                borderBottom:
                  index < paginatedEntries.length - 1
                    ? '1px solid #f3f4f6'
                    : 'none',
                backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9fafb',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                }}
              >
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                >
                  <span
                    style={{
                      backgroundColor:
                        entry.packageType === 'theme' ? '#3b82f6' : '#10b981',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {entry.packageType}
                  </span>
                  <h4
                    style={{
                      margin: 0,
                      color: '#1f2937',
                      fontSize: '1.125rem',
                    }}
                  >
                    {entry.packageName}
                  </h4>
                  <span
                    style={{
                      backgroundColor:
                        entry.packageType === 'theme' ? '#3b82f6' : '#10b981',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                    }}
                  >
                    v{cleanVersionString(entry.version)}
                  </span>
                </div>
                <span
                  style={{
                    color: '#6b7280',
                    fontSize: '0.875rem',
                    cursor: 'help',
                  }}
                  title={`${entry.date} ${entry.time || ''}`}
                >
                  {entry.time
                    ? formatDateTime(entry.date, entry.time)
                    : formatDateOnly(entry.date)}
                </span>
              </div>
              <div style={{ color: '#4b5563' }}>
                {entry.changes.map((change, changeIndex) => (
                  <div
                    key={changeIndex}
                    style={{
                      marginBottom: '0.5rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                      padding: '0.5rem',
                      backgroundColor:
                        change.tags && change.tags.length > 0
                          ? '#f0f9ff'
                          : 'transparent',
                      border:
                        change.tags && change.tags.length > 0
                          ? '1px solid #0ea5e9'
                          : '1px solid transparent',
                      borderRadius: '6px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      if (change.tags && change.tags.length > 0) {
                        e.currentTarget.style.backgroundColor = '#e0f2fe';
                        e.currentTarget.style.borderColor = '#0284c7';
                      }
                    }}
                    onMouseLeave={e => {
                      if (change.tags && change.tags.length > 0) {
                        e.currentTarget.style.backgroundColor = '#f0f9ff';
                        e.currentTarget.style.borderColor = '#0ea5e9';
                      }
                    }}
                  >
                    <span
                      style={{
                        backgroundColor:
                          change.type === 'feat'
                            ? '#10b981'
                            : change.type === 'fix'
                            ? '#f59e0b'
                            : change.type === 'docs'
                            ? '#6366f1'
                            : '#6b7280',
                        color: 'white',
                        padding: '0.125rem 0.375rem',
                        borderRadius: '3px',
                        fontSize: '0.65rem',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        minWidth: 'fit-content',
                        flexShrink: 0,
                        border: '1px solid transparent',
                        width: '35px',
                      }}
                    >
                      {change.type}
                    </span>
                    <span
                      style={{
                        flex: 1,
                        lineHeight: '1.3',
                        color: '#374151',
                        fontSize: '0.8rem',
                      }}
                    >
                      {change.scope && (
                        <strong
                          style={{
                            color: '#1f2937',
                            fontWeight: '600',
                          }}
                        >
                          ({change.scope}):{' '}
                        </strong>
                      )}
                      {change.description}
                      <div
                        style={{
                          marginTop: '0.25rem',
                          fontSize: '0.7rem',
                          color: '#9ca3af',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          flexWrap: 'wrap',
                          lineHeight: '1.2',
                        }}
                      >
                        {change.hash && (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              flexShrink: 0,
                            }}
                          >
                            <a
                              href={`https://github.com/CSPL-CARS24/turbo-ui/commit/${change.hash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontFamily: 'monospace',
                                backgroundColor: '#f3f4f6',
                                padding: '0.125rem 0.375rem',
                                borderRadius: '3px',
                                textDecoration: 'none',
                                color: '#374151',
                                cursor: 'pointer',
                                fontSize: '0.65rem',
                                fontWeight: '500',
                                border: '1px solid #e5e7eb',
                              }}
                              onMouseEnter={e => {
                                e.target.style.backgroundColor = '#e5e7eb';
                                e.target.style.color = '#1f2937';
                                e.target.style.borderColor = '#d1d5db';
                              }}
                              onMouseLeave={e => {
                                e.target.style.backgroundColor = '#f3f4f6';
                                e.target.style.color = '#374151';
                                e.target.style.borderColor = '#e5e7eb';
                              }}
                            >
                              #{change.hash}
                            </a>
                            {change.date && (
                              <span
                                style={{
                                  color: '#6b7280',
                                  fontSize: '0.65rem',
                                }}
                              >
                                {change.time
                                  ? formatDateTime(change.date, change.time)
                                  : formatDateOnly(change.date)}
                              </span>
                            )}
                          </div>
                        )}
                        {change.description &&
                          change.description.includes('Merge pull request #') &&
                          (() => {
                            const prMatch = change.description.match(
                              /Merge pull request #(\d+)/
                            );
                            if (prMatch) {
                              const prNumber = prMatch[1];
                              return (
                                <a
                                  href={`https://github.com/CSPL-CARS24/turbo-ui/pull/${prNumber}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{
                                    backgroundColor: '#3b82f6',
                                    color: 'white',
                                    padding: '0.125rem 0.375rem',
                                    borderRadius: '3px',
                                    textDecoration: 'none',
                                    cursor: 'pointer',
                                    fontSize: '0.65rem',
                                    fontWeight: '600',
                                    border: '1px solid #2563eb',
                                    flexShrink: 0,
                                  }}
                                  onMouseEnter={e => {
                                    e.target.style.backgroundColor = '#2563eb';
                                    e.target.style.borderColor = '#1d4ed8';
                                  }}
                                  onMouseLeave={e => {
                                    e.target.style.backgroundColor = '#3b82f6';
                                    e.target.style.borderColor = '#2563eb';
                                  }}
                                >
                                  PR #{prNumber}
                                </a>
                              );
                            }
                            return null;
                          })()}

                        {change.author && (
                          <span
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              fontSize: '0.65rem',
                              flexShrink: 0,
                            }}
                          >
                            👤 {change.author.name}
                          </span>
                        )}
                        {change.tags && change.tags.length > 0 && (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.25rem',
                              flexShrink: 0,
                            }}
                          >
                            <a
                              href={`https://github.com/CSPL-CARS24/turbo-ui/releases/tag/${change.tags[0]}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.125rem',
                                backgroundColor: '#0ea5e9',
                                color: 'white',
                                padding: '0.125rem 0.375rem',
                                borderRadius: '3px',
                                fontWeight: '600',
                                textDecoration: 'none',
                                cursor: 'pointer',
                                fontSize: '0.65rem',
                                border: '1px solid #0284c7',
                              }}
                              onMouseEnter={e => {
                                e.target.style.backgroundColor = '#0284c7';
                                e.target.style.borderColor = '#0369a1';
                              }}
                              onMouseLeave={e => {
                                e.target.style.backgroundColor = '#0ea5e9';
                                e.target.style.borderColor = '#0284c7';
                              }}
                            >
                              🏷️ v
                              {extractVersionFromTag(
                                change.tags[0],
                                entry.packageName
                              )}
                            </a>
                            <span
                              style={{
                                color: '#6b7280',
                                fontSize: '0.6rem',
                              }}
                            >
                              {change.tags[0]}
                            </span>
                          </div>
                        )}
                      </div>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem',
            marginTop: '2rem',
          }}
        >
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              backgroundColor: currentPage === 1 ? '#f3f4f6' : '#ffffff',
              color: currentPage === 1 ? '#9ca3af' : '#374151',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
            }}
          >
            ← Previous
          </button>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              color: '#6b7280',
            }}
          >
            Page {currentPage} of {totalPages}
            <span style={{ color: '#9ca3af' }}>
              ({startIndex + 1}-{Math.min(endIndex, totalItems)} of {totalItems}
              )
            </span>
          </div>

          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage === totalPages}
            style={{
              padding: '0.5rem 1rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              backgroundColor:
                currentPage === totalPages ? '#f3f4f6' : '#ffffff',
              color: currentPage === totalPages ? '#9ca3af' : '#374151',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
            }}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export const Changelog = () => (
  <div>
    <PaginatedChangelog data={changelogData} />
  </div>
);
