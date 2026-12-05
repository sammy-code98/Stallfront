import type { ReactNode } from "react";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { button } from "./styles";

/** Asks before something that can't be undone. */
export default function ConfirmDialog({
  isOpen,
  title,
  body,
  confirmLabel,
  cancelLabel = "Keep it",
  isDestructive,
  isLoading,
  onConfirm,
  onClose,
}: {
  isOpen: boolean;
  title: string;
  body: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  isLoading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      radius="md"
      placement="center"
      size="sm"
      classNames={{ backdrop: "bg-brand-black3/40" }}
    >
      <ModalContent>
        <ModalHeader className="text-lg font-semibold tracking-tight">
          {title}
        </ModalHeader>
        <ModalBody className="text-pretty text-brand-grey">{body}</ModalBody>
        <ModalFooter>
          <Button
            radius="sm"
            variant="bordered"
            className={button.outline}
            onPress={onClose}
          >
            {cancelLabel}
          </Button>
          <Button
            radius="sm"
            className={isDestructive ? button.dangerSolid : button.ink}
            isLoading={isLoading}
            onPress={onConfirm}
          >
            {confirmLabel}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
