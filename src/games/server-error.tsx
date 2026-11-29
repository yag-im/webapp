import { analytics } from '@/analytics/track';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import * as React from 'react';

// error codes sent by sigsvc in signaling `error` messages (see sigsvc/biz/errors.py)
export const SIGSVC_ERROR_NOT_FOUND = 1404; // session not found / unknown peer
export const SIGSVC_ERROR_OPERATIONAL = 1409; // sigsvc or yagsvc failure (e.g. cluster out of resources)
export const SIGSVC_ERROR_SESSIONS_QUOTA_EXCEEDED = 1429;

const SERVER_ERRORS: Record<number, { title: string; text: string; analyticsDescription: string }> = {
    [SIGSVC_ERROR_OPERATIONAL]: {
        title: 'Service Unavailable',
        text: "We're sorry, all available game streaming servers are currently at capacity. Please try again later.",
        analyticsDescription: 'server_unavailable_1409',
    },
    [SIGSVC_ERROR_SESSIONS_QUOTA_EXCEEDED]: {
        title: 'Too Many Game Sessions',
        text: "You've reached the limit of simultaneously running games. Please close your other game sessions (e.g. in another browser tab or device) and try again.",
        analyticsDescription: 'sessions_quota_exceeded_1429',
    },
    [SIGSVC_ERROR_NOT_FOUND]: {
        title: 'Game Session Not Found',
        text: "We're sorry, the game session could not be found. Please try again.",
        analyticsDescription: 'session_not_found_1404',
    },
};

export function isServerErrorCode(code?: number): code is number {
    return code !== undefined && code in SERVER_ERRORS;
}

export interface ServerErrorDialogProps {
    code: number; // one of the SIGSVC_ERROR_* codes
    onClose: () => void;
    disablePortal: boolean; // when false, dialog is not visible in the fullscreen mode
}

export default function ServerErrorDialog(props: ServerErrorDialogProps) {
    const [open, setOpen] = React.useState(true);

    const { code, onClose, disablePortal = false } = props;
    const error = SERVER_ERRORS[code] ?? SERVER_ERRORS[SIGSVC_ERROR_OPERATIONAL];

    React.useEffect(() => {
        analytics.exception({ description: error.analyticsDescription, fatal: false });
    }, [error]);

    const handleClose = () => {
        onClose();
        setOpen(false);
    };

    return (
        <Dialog
            open={open}
            aria-labelledby="server-error-dialog-title"
            aria-describedby="server-error-dialog-description"
            disablePortal={disablePortal}
        >
            <DialogTitle id="server-error-dialog-title">
                {error.title}
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="server-error-dialog-description">
                    {error.text}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} autoFocus>OK</Button>
            </DialogActions>
        </Dialog>
    );
}
