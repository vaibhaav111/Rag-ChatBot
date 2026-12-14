// // import { useState } from 'react';
// // import { Box, IconButton, Typography } from '@mui/material';
// // import FilesIcon from '@mui/icons-material/Description';
// // import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
// // import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// // import { toast } from 'react-toastify';
// // import { deleteDocument } from '../../api/endpoints.js';
// // import ConfirmDialog from '../common/ConfirmDialog.jsx';

// // const FilesPage = ({ files, setFiles }) => {
// //   const [pendingFile, setPendingFile] = useState(null);
// //   const [deleting, setDeleting] = useState(false);

// //   const requestDelete = (file) => setPendingFile(file);
// //   const cancelDelete = () => (!deleting ? setPendingFile(null) : null);

// //   const confirmDelete = async () => {
// //     if (!pendingFile) return;
// //     setDeleting(true);
// //     try {
// //       await deleteDocument(pendingFile.id);
// //       toast.success('File deleted.');
// //     } catch (err) {
// //       // Best-effort: still remove locally so the UI stays usable even if
// //       // the backend doesn't recognize the id (e.g. no document_id returned).
// //       toast.error(err.friendlyMessage || 'Delete failed on server; removed locally.');
// //     } finally {
// //       setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
// //       setDeleting(false);
// //       setPendingFile(null);
// //     }
// //   };

// //   return (
// //     <Box
// //       sx={{
// //         flex: 1,
// //         display: 'flex',
// //         flexDirection: 'column',
// //         padding: { xs: '20px', md: '30px 40px' },
// //         overflowY: 'auto',
// //         width: '100%',
// //       }}
// //     >
// //       <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#09090b', mb: '8px' }}>
// //         📁 My Files
// //       </Typography>
// //       <Typography sx={{ color: 'custom.heroSubtitle', mb: '32px', fontSize: '0.95rem', fontWeight: 500 }}>
// //         All uploaded files are available for RAG retrieval. You can delete them anytime.
// //       </Typography>

// //       <Box
// //         sx={{
// //           width: '100%',
// //           bgcolor: 'rgba(255,255,255,0.5)',
// //           backdropFilter: 'blur(4px)',
// //           borderRadius: '10px',
// //           padding: '24px 28px',
// //           border: '1px solid',
// //           borderColor: 'custom.cardBorder',
// //           boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
// //         }}
// //       >
// //         <Box sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', display: 'flex', alignItems: 'center', gap: '12px', mb: '16px' }}>
// //           <FilesIcon sx={{ fontSize: 20 }} /> File History
// //         </Box>

// //         <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', mt: 1 }}>
// //           {files.length === 0 && (
// //             <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
// //               No files uploaded yet.
// //             </Typography>
// //           )}

// //           {files.map((f) => (
// //             <Box
// //               key={f.id}
// //               sx={{
// //                 display: 'flex',
// //                 alignItems: 'center',
// //                 justifyContent: 'space-between',
// //                 bgcolor: 'custom.fileBg',
// //                 padding: '10px 16px',
// //                 borderRadius: '10px',
// //                 border: '1px solid',
// //                 borderColor: 'custom.fileBorder',
// //               }}
// //             >
// //               <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontWeight: 500, color: '#18181b', minWidth: 0 }}>
// //                 <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: '#64748b', flexShrink: 0 }} />
// //                 <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
// //                   {f.name}
// //                 </Typography>
// //                 <Typography component="span" sx={{ color: '#71717a', fontSize: '0.75rem', fontWeight: 500, flexShrink: 0 }}>
// //                   ({(f.size / 1024).toFixed(1)} KB)
// //                 </Typography>
// //               </Box>
// //               <IconButton
// //                 size="small"
// //                 onClick={() => requestDelete(f)}
// //                 sx={{ color: '#71717a', '&:hover': { bgcolor: '#e4e4e7', color: '#b91c1c' } }}
// //               >
// //                 <DeleteOutlineIcon sx={{ fontSize: 16 }} />
// //               </IconButton>
// //             </Box>
// //           ))}
// //         </Box>
// //       </Box>

// //       <ConfirmDialog
// //         open={!!pendingFile}
// //         title="Delete this file?"
// //         message={`"${pendingFile?.name || ''}" will be permanently removed and will no longer be used to answer questions.`}
// //         confirmText="Delete"
// //         confirmColor="error"
// //         loading={deleting}
// //         onConfirm={confirmDelete}
// //         onClose={cancelDelete}
// //       />
// //     </Box>
// //   );
// // };

// // export default FilesPage;



// import { useState, useEffect } from 'react';
// import { Box, IconButton, Typography } from '@mui/material';
// import FilesIcon from '@mui/icons-material/Description';
// import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
// import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// import { toast } from 'react-toastify';
// import { deleteDocument, listDocuments } from '../../api/endpoints.js';
// import ConfirmDialog from '../common/ConfirmDialog.jsx';

// const FilesPage = ({ files, setFiles }) => {
//   const [pendingFile, setPendingFile] = useState(null);
//   const [deleting, setDeleting] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Fetch documents when component mounts
//   useEffect(() => {
//     const fetchDocuments = async () => {
//       setLoading(true);
//       try {
//         const response = await listDocuments();
//         // Assuming the response structure matches what you expect
//         // The backend might return { documents: [...] } or just the array directly
//         const documents = response.data.documents || response.data || [];
//         setFiles(documents);
//       } catch (err) {
//         toast.error(err.friendlyMessage || 'Failed to load documents.');
//         console.error('Error fetching documents:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocuments();
//   }, [setFiles]);

//   const requestDelete = (file) => setPendingFile(file);
//   const cancelDelete = () => (!deleting ? setPendingFile(null) : null);

//   // const confirmDelete = async () => {
//   //   if (!pendingFile) return;
//   //   setDeleting(true);
//   //   try {
//   //     await deleteDocument(pendingFile.id);
//   //     toast.success('File deleted.');
//   //     // Refresh the list after deletion
//   //     const response = await listDocuments();
//   //     const documents = response.data.documents || response.data || [];
//   //     setFiles(documents);
//   //   } catch (err) {
//   //     // Best-effort: still remove locally so the UI stays usable even if
//   //     // the backend doesn't recognize the id (e.g. no document_id returned).
//   //     toast.error(err.friendlyMessage || 'Delete failed on server; removed locally.');
//   //     // Remove from local state as fallback
//   //     setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
//   //   } finally {
//   //     setDeleting(false);
//   //     setPendingFile(null);
//   //   }
//   // };

// const confirmDelete = async () => {
//     if (!pendingFile) return;
//     setDeleting(true);
//     try {
//       await deleteDocument(pendingFile.id);
//       toast.success('File deleted.');
//       setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
//     } catch (err) {
//       toast.error(err.friendlyMessage || 'Delete failed on server.');
//     } finally {
//       setDeleting(false);
//       setPendingFile(null);
//     }
//   };


//   return (
//     <Box
//       sx={{
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         padding: { xs: '20px', md: '30px 40px' },
//         overflowY: 'auto',
//         width: '100%',
//       }}
//     >
//       <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#09090b', mb: '8px' }}>
//         📁 My Files
//       </Typography>
//       <Typography sx={{ color: 'custom.heroSubtitle', mb: '32px', fontSize: '0.95rem', fontWeight: 500 }}>
//         All uploaded files are available for RAG retrieval. You can delete them anytime.
//       </Typography>

//       <Box
//         sx={{
//           width: '100%',
//           bgcolor: 'rgba(255,255,255,0.5)',
//           backdropFilter: 'blur(4px)',
//           borderRadius: '10px',
//           padding: '24px 28px',
//           border: '1px solid',
//           borderColor: 'custom.cardBorder',
//           boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
//         }}
//       >
//         <Box sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', display: 'flex', alignItems: 'center', gap: '12px', mb: '16px' }}>
//           <FilesIcon sx={{ fontSize: 20 }} /> File History
//         </Box>

//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', mt: 1 }}>
//           {loading && (
//             <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
//               Loading files...
//             </Typography>
//           )}

//           {!loading && files.length === 0 && (
//             <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
//               No files uploaded yet.
//             </Typography>
//           )}

//           {!loading && files.map((f) => (
//             <Box
//               key={f.id}
//               sx={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 bgcolor: 'custom.fileBg',
//                 padding: '10px 16px',
//                 borderRadius: '10px',
//                 border: '1px solid',
//                 borderColor: 'custom.fileBorder',
//               }}
//             >
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontWeight: 500, color: '#18181b', minWidth: 0 }}>
//                 <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: '#64748b', flexShrink: 0 }} />
//                 <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                   {f.name}
//                 </Typography>
//                 <Typography component="span" sx={{ color: '#71717a', fontSize: '0.75rem', fontWeight: 500, flexShrink: 0 }}>
//                   ({(f.size / 1024).toFixed(1)} KB)
//                 </Typography>
//               </Box>
//               <IconButton
//                 size="small"
//                 onClick={() => requestDelete(f)}
//                 sx={{ color: '#71717a', '&:hover': { bgcolor: '#e4e4e7', color: '#b91c1c' } }}
//               >
//                 <DeleteOutlineIcon sx={{ fontSize: 16 }} />
//               </IconButton>
//             </Box>
//           ))}
//         </Box>
//       </Box>

//       <ConfirmDialog
//         open={!!pendingFile}
//         title="Delete this file?"
//         message={`"${pendingFile?.name || ''}" will be permanently removed and will no longer be used to answer questions.`}
//         confirmText="Delete"
//         confirmColor="error"
//         loading={deleting}
//         onConfirm={confirmDelete}
//         onClose={cancelDelete}
//       />
//     </Box>
//   );
// };

// export default FilesPage;



// import { useState } from 'react';
// import { Box, IconButton, Typography } from '@mui/material';
// import FilesIcon from '@mui/icons-material/Description';
// import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
// import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// import { toast } from 'react-toastify';
// import { deleteDocument } from '../../api/endpoints.js';
// import ConfirmDialog from '../common/ConfirmDialog.jsx';

// const FilesPage = ({ files, setFiles }) => {
//   const [pendingFile, setPendingFile] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   const requestDelete = (file) => setPendingFile(file);
//   const cancelDelete = () => (!deleting ? setPendingFile(null) : null);

//   const confirmDelete = async () => {
//     if (!pendingFile) return;
//     setDeleting(true);
//     try {
//       await deleteDocument(pendingFile.id);
//       toast.success('File deleted.');
//     } catch (err) {
//       // Best-effort: still remove locally so the UI stays usable even if
//       // the backend doesn't recognize the id (e.g. no document_id returned).
//       toast.error(err.friendlyMessage || 'Delete failed on server; removed locally.');
//     } finally {
//       setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
//       setDeleting(false);
//       setPendingFile(null);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         padding: { xs: '20px', md: '30px 40px' },
//         overflowY: 'auto',
//         width: '100%',
//       }}
//     >
//       <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#09090b', mb: '8px' }}>
//         📁 My Files
//       </Typography>
//       <Typography sx={{ color: 'custom.heroSubtitle', mb: '32px', fontSize: '0.95rem', fontWeight: 500 }}>
//         All uploaded files are available for RAG retrieval. You can delete them anytime.
//       </Typography>

//       <Box
//         sx={{
//           width: '100%',
//           bgcolor: 'rgba(255,255,255,0.5)',
//           backdropFilter: 'blur(4px)',
//           borderRadius: '10px',
//           padding: '24px 28px',
//           border: '1px solid',
//           borderColor: 'custom.cardBorder',
//           boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
//         }}
//       >
//         <Box sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', display: 'flex', alignItems: 'center', gap: '12px', mb: '16px' }}>
//           <FilesIcon sx={{ fontSize: 20 }} /> File History
//         </Box>

//         <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', mt: 1 }}>
//           {files.length === 0 && (
//             <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
//               No files uploaded yet.
//             </Typography>
//           )}

//           {files.map((f) => (
//             <Box
//               key={f.id}
//               sx={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 bgcolor: 'custom.fileBg',
//                 padding: '10px 16px',
//                 borderRadius: '10px',
//                 border: '1px solid',
//                 borderColor: 'custom.fileBorder',
//               }}
//             >
//               <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontWeight: 500, color: '#18181b', minWidth: 0 }}>
//                 <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: '#64748b', flexShrink: 0 }} />
//                 <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
//                   {f.name}
//                 </Typography>
//                 <Typography component="span" sx={{ color: '#71717a', fontSize: '0.75rem', fontWeight: 500, flexShrink: 0 }}>
//                   ({(f.size / 1024).toFixed(1)} KB)
//                 </Typography>
//               </Box>
//               <IconButton
//                 size="small"
//                 onClick={() => requestDelete(f)}
//                 sx={{ color: '#71717a', '&:hover': { bgcolor: '#e4e4e7', color: '#b91c1c' } }}
//               >
//                 <DeleteOutlineIcon sx={{ fontSize: 16 }} />
//               </IconButton>
//             </Box>
//           ))}
//         </Box>
//       </Box>

//       <ConfirmDialog
//         open={!!pendingFile}
//         title="Delete this file?"
//         message={`"${pendingFile?.name || ''}" will be permanently removed and will no longer be used to answer questions.`}
//         confirmText="Delete"
//         confirmColor="error"
//         loading={deleting}
//         onConfirm={confirmDelete}
//         onClose={cancelDelete}
//       />
//     </Box>
//   );
// };

// export default FilesPage;



import { useState, useEffect } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import FilesIcon from '@mui/icons-material/Description';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { toast } from 'react-toastify';
import { deleteDocument, listDocuments } from '../../api/endpoints.js';
import ConfirmDialog from '../common/ConfirmDialog.jsx';

const FilesPage = ({ files, setFiles }) => {
  const [pendingFile, setPendingFile] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch documents when component mounts
  useEffect(() => {
    const fetchDocuments = async () => {
      setLoading(true);
      try {
        const response = await listDocuments();
        // Backend returns { documents: [...] } with each item shaped as
        // { document_id, filename, chunks_indexed } — map to the field
        // names this component renders (id, name, chunks).
        const raw = response.data.documents || response.data || [];
        const documents = raw.map((d) => ({
          id: d.document_id,
          name: d.filename,
          chunks: d.chunks_indexed,
        }));
        setFiles(documents);
      } catch (err) {
        toast.error(err.friendlyMessage || 'Failed to load documents.');
        console.error('Error fetching documents:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [setFiles]);

  const requestDelete = (file) => setPendingFile(file);
  const cancelDelete = () => (!deleting ? setPendingFile(null) : null);

  // const confirmDelete = async () => {
  //   if (!pendingFile) return;
  //   setDeleting(true);
  //   try {
  //     await deleteDocument(pendingFile.id);
  //     toast.success('File deleted.');
  //     // Refresh the list after deletion
  //     const response = await listDocuments();
  //     const documents = response.data.documents || response.data || [];
  //     setFiles(documents);
  //   } catch (err) {
  //     // Best-effort: still remove locally so the UI stays usable even if
  //     // the backend doesn't recognize the id (e.g. no document_id returned).
  //     toast.error(err.friendlyMessage || 'Delete failed on server; removed locally.');
  //     // Remove from local state as fallback
  //     setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
  //   } finally {
  //     setDeleting(false);
  //     setPendingFile(null);
  //   }
  // };

const confirmDelete = async () => {
    if (!pendingFile) return;
    setDeleting(true);
    try {
      await deleteDocument(pendingFile.id);
      toast.success('File deleted.');
      setFiles((prev) => prev.filter((f) => f.id !== pendingFile.id));
    } catch (err) {
      toast.error(err.friendlyMessage || 'Delete failed on server.');
    } finally {
      setDeleting(false);
      setPendingFile(null);
    }
  };


  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: { xs: '20px', md: '30px 40px' },
        overflowY: 'auto',
        width: '100%',
      }}
    >
      <Typography sx={{ fontSize: '1.8rem', fontWeight: 800, color: '#09090b', mb: '8px' }}>
        📁 My Files
      </Typography>
      <Typography sx={{ color: 'custom.heroSubtitle', mb: '32px', fontSize: '0.95rem', fontWeight: 500 }}>
        All uploaded files are available for RAG retrieval. You can delete them anytime.
      </Typography>

      <Box
        sx={{
          width: '100%',
          bgcolor: 'rgba(255,255,255,0.5)',
          backdropFilter: 'blur(4px)',
          borderRadius: '10px',
          padding: '24px 28px',
          border: '1px solid',
          borderColor: 'custom.cardBorder',
          boxShadow: '0 8px 20px rgba(0,0,0,0.02)',
        }}
      >
        <Box sx={{ fontSize: '1.1rem', fontWeight: 700, color: '#09090b', display: 'flex', alignItems: 'center', gap: '12px', mb: '16px' }}>
          <FilesIcon sx={{ fontSize: 20 }} /> File History
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px', mt: 1 }}>
          {loading && (
            <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
              Loading files...
            </Typography>
          )}

          {!loading && files.length === 0 && (
            <Typography sx={{ color: 'custom.emptyText', fontSize: '0.9rem', fontWeight: 500, py: '12px', textAlign: 'center' }}>
              No files uploaded yet.
            </Typography>
          )}

          {!loading && files.map((f) => (
            <Box
              key={f.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                bgcolor: 'custom.fileBg',
                padding: '10px 16px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: 'custom.fileBorder',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontWeight: 500, color: '#18181b', minWidth: 0 }}>
                <InsertDriveFileOutlinedIcon sx={{ fontSize: 18, color: '#64748b', flexShrink: 0 }} />
                <Typography component="span" sx={{ fontSize: 'inherit', fontWeight: 'inherit', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {f.name}
                </Typography>
                <Typography component="span" sx={{ color: '#71717a', fontSize: '0.75rem', fontWeight: 500, flexShrink: 0 }}>
                  ({f.chunks} chunks)
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={() => requestDelete(f)}
                sx={{ color: '#71717a', '&:hover': { bgcolor: '#e4e4e7', color: '#b91c1c' } }}
              >
                <DeleteOutlineIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          ))}
        </Box>
      </Box>

      <ConfirmDialog
        open={!!pendingFile}
        title="Delete this file?"
        message={`"${pendingFile?.name || ''}" will be permanently removed and will no longer be used to answer questions.`}
        confirmText="Delete"
        confirmColor="error"
        loading={deleting}
        onConfirm={confirmDelete}
        onClose={cancelDelete}
      />
    </Box>
  );
};

export default FilesPage;