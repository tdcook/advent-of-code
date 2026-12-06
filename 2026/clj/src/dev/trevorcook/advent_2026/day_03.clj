(ns dev.trevorcook.advent-2026.day-03
  (:require
   [clojure.string :as s]
   [dev.trevorcook.advent-2026.common :refer [input-lines]]))

(defn has-tree? [row col tree-map] (some #(= % col) (tree-map row)))

(defn squares-for-row-with-rotations [[row-num trees] tree-map]
  (->> trees
       (map-indexed
        (fn [idx col]
          [col
           (let [max-col (apply max (keys tree-map))
                 max-col-offset (- max-col idx)]
             (mapv (fn [row-offset] [row-offset (range 0 max-col-offset)])
                   (range 1 col)))]))
       println
       (mapv
        (fn [[col1 offsets]]
           (mapv
            (fn [[row-offset col-offsets]]
              [row-offset
               (filterv (fn [col-offset]
                          (let [col2 (+ col1 col-offset)
                                row2 (+ row-num row-offset)
                                col3 (- col2 row-offset)
                                row3 (+ row2 col-offset)
                                col4 (- col1 row-offset)
                                row4 (+ row-num col-offset)]
                          (and (has-tree? row2 col2 tree-map)
                               (has-tree? row3 col3 tree-map)
                               (has-tree? row4 col4 tree-map)))) col-offsets)])
            offsets)))))

(defn squares-for-row [[row-num trees] tree-map]
  (->> trees
       (map-indexed (fn [idx col] [col (subvec trees (inc idx) (count trees))]))
       (mapv
        (fn [[col1 tree-cols]]
          (count
           (filterv (fn [col2]
                      (let [row2 (+ row-num (- col2 col1))]
                        (and (has-tree? row2 col1 tree-map)
                             (has-tree? row2 col2 tree-map)))) tree-cols))))
       (apply +)))

(defn tree-map [input-lines]
  (->> input-lines
       (map (fn [line]
              (->> (s/split line #"")
                   (map-indexed #(if (= %2 ".") nil %1))
                   (filterv #(not (nil? %))))))
       (zipmap (range 0 (count input-lines)))))

;; Part 1 (402)
(let [tree-map (tree-map (input-lines 3))]
  (reduce (fn [total row] (+ total (squares-for-row row tree-map))) 0 tree-map))

;; Part 2
