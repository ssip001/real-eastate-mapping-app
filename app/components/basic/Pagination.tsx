import Pagination from '@mui/material/Pagination';

interface PaginationCmpProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const PaginationCmp = ({ currentPage, totalPages, onPageChange }: PaginationCmpProps) => {
    const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
        onPageChange(page);
    };

    return (
        <Pagination 
            count={totalPages} 
            page={currentPage}
            onChange={handlePageChange}
            variant="outlined" 
            shape="rounded" 
            sx={{
                '& .MuiPaginationItem-root': {
                    color: '#1D4ED8', // normal text color
                },
                '& .MuiPaginationItem-page.Mui-selected': {
                    backgroundColor: '#1D4ED8', // selected page background
                    color: '#fff', // selected page text color
                    '&:hover': {
                        backgroundColor: '#1D4ED8', // selected page hover background
                    },
                },
                '& .MuiPaginationItem-page:hover': {
                    backgroundColor: 'rgba(37, 99, 235, 0.1)', // hover background for pages
                }
            }} 
        />
    )
}

export default PaginationCmp;