(ns dev.trevorcook.advent-2026.day-01
  (:require
   [dev.trevorcook.advent-2026.common :refer [input-lines]]))

;; Part 1 (239018234)
(->> (input-lines 1)
     frequencies
     (sort-by last >)
     (take 3)
     (map first)
     (map parse-long)
     (apply *))

;; Part 2 (136246968)
(->> (input-lines 1)
     frequencies
     (sort-by last)
     (take 3)
     (map first)
     (map parse-long)
     (apply *))
