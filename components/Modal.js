import { Modal, Box } from '@mui/material'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#fff',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
}

const CustomModal = ({ children, state, handleClose }) => {
  return(
    <div>
      <Modal
        open={state}
        onClose={handleClose}
      >
        <Box sx={style}>
          {children}
        </Box>
      </Modal>
    </div>
  ) 
}

export default CustomModal

