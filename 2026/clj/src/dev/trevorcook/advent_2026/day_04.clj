(ns dev.trevorcook.advent-2026.day-04
  (:require
   [dev.trevorcook.advent-2026.common :refer [input-lines]]))

(defn reconcilable? [& cs]
  (<= (->> cs
           (filter #(and (not (nil? %)) (not= \? %)))
           set
           count)
      1))

(defn unique-colors [line]
  (max 1 (count (keys (dissoc (frequencies line) \?)))))

(defn instruction-count [line]
  (loop [partition-size (unique-colors line)]
    (if (= partition-size (count line))
      partition-size
      (let [partitions (mapv #(into [] %) (partition-all partition-size line))]
        (if
         (->> partition-size
              (range 0)
              (mapv (fn [idx]
                      (mapv #(get (partitions %) idx)
                            (range 0 (count partitions)))))
              (every? #(apply reconcilable? %)))
          partition-size
          (recur (inc partition-size)))))))

;; Part 1 (8048)
(->> (input-lines 4)
     (mapv instruction-count)
     (apply +))

;; Part 2 (1846)
(->> (input-lines 4)
     (apply str)
     instruction-count)
