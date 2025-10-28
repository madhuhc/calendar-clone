import { useCalendar } from '@/context/CalendarContext';
import { useEffect } from 'react';

export function useKeyboardShortcuts() {
  const {
    setViewType,
    goToToday,
    navigateDate,
    openCreateModal,
    closeCreateModal,
    closeDetailsModal,
    closeQuickCreate,
    state,
  } = useCalendar();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Close modals with Escape
      if (e.key === 'Escape') {
        if (state.modalState.isCreateModalOpen) {
          closeCreateModal();
        } else if (state.modalState.isDetailsModalOpen) {
          closeDetailsModal();
        } else if (state.modalState.quickCreateData) {
          closeQuickCreate();
        }
        return;
      }

      // Ignore if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // View shortcuts
      if (e.key === 'm' || e.key === 'M') {
        setViewType('month');
      } else if (e.key === 'w' || e.key === 'W') {
        setViewType('week');
      } else if (e.key === 'd' || e.key === 'D') {
        setViewType('day');
      }
      // Navigation shortcuts
      else if (e.key === 't' || e.key === 'T') {
        goToToday();
      } else if (e.key === 'ArrowLeft') {
        navigateDate('prev');
      } else if (e.key === 'ArrowRight') {
        navigateDate('next');
      }
      // Create event
      else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        openCreateModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    setViewType,
    goToToday,
    navigateDate,
    openCreateModal,
    closeCreateModal,
    closeDetailsModal,
    closeQuickCreate,
    state.modalState,
  ]);
}

