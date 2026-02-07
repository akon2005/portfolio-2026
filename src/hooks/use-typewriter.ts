
import { useState, useEffect } from "react";

export function useTypewriter(words: string[], typingSpeed = 150, deletingSpeed = 100, pauseDuration = 2000) {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [text, setText] = useState("");

    useEffect(() => {
        if (index === words.length) {
            setIndex(0);
            return;
        }

        if (subIndex === words[index].length + 1 && !isDeleting) {
            // Finished typing word, wait before deleting
            const timeout = setTimeout(() => {
                setIsDeleting(true);
            }, pauseDuration);
            return () => clearTimeout(timeout);
        }

        if (subIndex === 0 && isDeleting) {
            // Finished deleting word, move to next
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
            setText(words[index].substring(0, subIndex));
        }, isDeleting ? deletingSpeed : typingSpeed);

        return () => clearTimeout(timeout);
    }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, pauseDuration]);

    return text;
}
