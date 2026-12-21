import {
    IconCalendar,
    IconCalendarCheck,
    IconCalendarX,
    IconClock,
    IconCheck,
    IconX,
    IconRefreshCw,
    IconWallet,
    IconCreditCard,
    IconBriefcase,
    IconUser,
    IconHospital,
    IconVideo,
    IconMessageSquare,
    IconBell,
    IconSettings,
} from "../../../components/Icons";

export const NOTIFICATION_UI_CONFIG = {
    DEFAULT: {
        label: "Notification",
        icon: IconBell,
        color: "text-text-muted",
        background: "bg-bg",
    },
    
    // APPOINTMENT
    APPOINTMENT_CONFIRMED: {
        label: "Appointment Confirmed",
        icon: IconCalendarCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    APPOINTMENT_REJECTED: {
        label: "Appointment Rejected",
        icon: IconCalendarX,
        color: "text-error",
        background: "bg-error-bg",
    },
    APPOINTMENT_CANCELLED: {
        label: "Appointment Cancelled",
        icon: IconCalendarX,
        color: "text-error",
        background: "bg-error-bg",
    },
    APPOINTMENT_RESCHEDULED: {
        label: "Appointment Rescheduled",
        icon: IconRefreshCw,
        color: "text-primary",
        background: "bg-primary-light",
    },
    APPOINTMENT_REMINDER: {
        label: "Appointment Reminder",
        icon: IconClock,
        color: "text-warning",
        background: "bg-warning-bg",
    },
    APPOINTMENT_COMPLETED: {
        label: "Appointment Completed",
        icon: IconCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    APPOINTMENT_MISSED: {
        label: "Appointment Missed",
        icon: IconClock,
        color: "text-error",
        background: "bg-error-bg",
    },

    // PAYMENT
    PAYMENT_INITIATED: {
        label: "Payment Initiated",
        icon: IconWallet,
        color: "text-warning",
        background: "bg-warning-bg",
    },
    PAYMENT_SUCCESS: {
        label: "Payment Successful",
        icon: IconCreditCard,
        color: "text-success",
        background: "bg-success-bg",
    },
    PAYMENT_FAILED: {
        label: "Payment Failed",
        icon: IconCreditCard,
        color: "text-error",
        background: "bg-error-bg",
    },
    REFUND_INITIATED: {
        label: "Refund Initiated",
        icon: IconRefreshCw,
        color: "text-warning",
        background: "bg-warning-bg",
    },
    REFUND_COMPLETED: {
        label: "Refund Completed",
        icon: IconCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    REFUND_FAILED: {
        label: "Refund Failed",
        icon: IconX,
        color: "text-error",
        background: "bg-error-bg",
    },

    // ASSIGNMENT
    DOCTOR_ASSIGNED: {
        label: "Doctor Assigned",
        icon: IconUser,
        color: "text-teal",
        background: "bg-teal-light",
    },
    DOCTOR_REMOVED: {
        label: "Doctor Removed",
        icon: IconUser,
        color: "text-error",
        background: "bg-error-bg",
    },

    // LEAVE
    LEAVE_REQUESTED: {
        label: "Leave Requested",
        icon: IconCalendar,
        color: "text-warning",
        background: "bg-warning-bg",
    },
    LEAVE_APPROVED: {
        label: "Leave Approved",
        icon: IconCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    LEAVE_REJECTED: {
        label: "Leave Rejected",
        icon: IconX,
        color: "text-error",
        background: "bg-error-bg",
    },
    LEAVE_CANCELLED: {
        label: "Leave Cancelled",
        icon: IconCalendar,
        color: "text-text-muted",
        background: "bg-bg",
    },

    // SCHEDULE
    SCHEDULE_CREATED: {
        label: "Schedule Created",
        icon: IconCalendar,
        color: "text-primary",
        background: "bg-primary-light",
    },
    SCHEDULE_UPDATED: {
        label: "Schedule Updated",
        icon: IconRefreshCw,
        color: "text-primary",
        background: "bg-primary-light",
    },
    SCHEDULE_CANCELLED: {
        label: "Schedule Cancelled",
        icon: IconCalendarX,
        color: "text-error",
        background: "bg-error-bg",
    },

    // INVITATION
    HOSPITAL_INVITATION_RECEIVED: {
        label: "Hospital Invitation",
        icon: IconHospital,
        color: "text-teal",
        background: "bg-teal-light",
    },
    HOSPITAL_INVITATION_ACCEPTED: {
        label: "Invitation Accepted",
        icon: IconCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    HOSPITAL_INVITATION_REJECTED: {
        label: "Invitation Rejected",
        icon: IconX,
        color: "text-error",
        background: "bg-error-bg",
    },

    // CONSULTATION
    CONSULTATION_STARTED: {
        label: "Consultation Started",
        icon: IconVideo,
        color: "text-teal",
        background: "bg-teal-light",
    },
    CONSULTATION_COMPLETED: {
        label: "Consultation Completed",
        icon: IconCheck,
        color: "text-success",
        background: "bg-success-bg",
    },
    CONSULTATION_CANCELLED: {
        label: "Consultation Cancelled",
        icon: IconVideo,
        color: "text-error",
        background: "bg-error-bg",
    },

    // PRESCRIPTION
    PRESCRIPTION_CREATED: {
        label: "Prescription Created",
        icon: IconBriefcase,
        color: "text-teal",
        background: "bg-teal-light",
    },
    PRESCRIPTION_UPDATED: {
        label: "Prescription Updated",
        icon: IconRefreshCw,
        color: "text-primary",
        background: "bg-primary-light",
    },

    // CHAT
    NEW_CHAT_REQUEST: {
        label: "New Chat Request",
        icon: IconMessageSquare,
        color: "text-teal",
        background: "bg-teal-light",
    },

    // SYSTEM
    SYSTEM_ANNOUNCEMENT: {
        label: "System Announcement",
        icon: IconBell,
        color: "text-primary",
        background: "bg-primary-light",
    },
    MAINTENANCE_NOTICE: {
        label: "Maintenance Notice",
        icon: IconSettings,
        color: "text-warning",
        background: "bg-warning-bg",
    },
} as const;
