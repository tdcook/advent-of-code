(ns dev.trevorcook.advent-2026.day-02
  (:require
   [clojure.string :as s]
   [dev.trevorcook.advent-2026.common :refer [input-string]]))

;; Part 1 (3568)
(->> (s/split (input-string 2) #"")
     (reduce
      (fn [[current-waypoint total] instruction]
        (let [waypoint-pattern "roygbvroygbv"
              split-pattern (subs
                             waypoint-pattern
                             (inc (s/index-of
                                   waypoint-pattern
                                   current-waypoint)))
              distance (inc (s/index-of split-pattern instruction))]
          [instruction (+ total distance)]))
      ["r" 0])
     second)

;; Part 2 (5845)
(let [waypoints ["r" "v" "b" "g" "y" "o"]
      freqs (frequencies (s/split (input-string 2) #""))]
  (second
   (reduce
    (fn [[current total] waypoint]
      (if (nil? (freqs waypoint))
        [current total]
        (let [initial-distance
              (- 6 (- (.indexOf waypoints waypoint)
                      (.indexOf waypoints current)))]
          [waypoint (+ total initial-distance (* 6 (dec (freqs waypoint))))])))
    ["r" 0]
    waypoints)))
